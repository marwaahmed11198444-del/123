<?php
/* =====================================================================
   Leyla Store — api.php
   سيرفر صغير بدون قاعدة بيانات: الملفات في data/
   متوافق مع PHP 7.4 فما فوق
   + ضغط وتصغير تلقائي لكل الصور المرفوعة (منتجات / آراء / إثبات تحويل)
   ===================================================================== */
declare(strict_types=1);

require __DIR__ . '/config.php';

define('DATA_DIR', __DIR__ . '/data');
define('UPLOAD_DIR', __DIR__ . '/uploads');
date_default_timezone_set('Africa/Cairo');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const GOV = [
    'Cairo'=>'القاهرة','Giza'=>'الجيزة','Alexandria'=>'الإسكندرية','Dakahlia'=>'الدقهلية','Red Sea'=>'البحر الأحمر','Beheira'=>'البحيرة',
    'Fayoum'=>'الفيوم','Gharbia'=>'الغربية','Ismailia'=>'الإسماعيلية','Monufia'=>'المنوفية','Minya'=>'المنيا','Qalyubia'=>'القليوبية',
    'New Valley'=>'الوادي الجديد','Suez'=>'السويس','Aswan'=>'أسوان','Assiut'=>'أسيوط','Beni Suef'=>'بني سويف','Port Said'=>'بورسعيد',
    'Damietta'=>'دمياط','Sharqia'=>'الشرقية','South Sinai'=>'جنوب سيناء','Kafr El Sheikh'=>'كفر الشيخ','Matrouh'=>'مطروح',
    'Luxor'=>'الأقصر','Qena'=>'قنا','North Sinai'=>'شمال سيناء','Sohag'=>'سوهاج'
];
const ORDER_STATUSES = ['pending','processing','confirmed','shipped','out_for_delivery','delivered','cancelled'];

/* ---------------------------------------------------------------- الحدود (كلها كبيرة) */
const LIMIT_ORDERS_PER_HOUR  = 10000;   // طلبات لكل جهاز في الساعة
const LIMIT_UPLOADS_PER_HOUR = 10000;   // رفع صور (إثبات/آراء) لكل جهاز في الساعة
const LIMIT_SAVED_ORDERS     = 10000;   // عدد الطلبات المحفوظة
const LIMIT_PRODUCTS         = 10000;   // عدد المنتجات
const LIMIT_SAVED_REVIEWS    = 10000;   // عدد الآراء المحفوظة
const LIMIT_PROOF_IMAGES     = 5;       // أقصى عدد صور إثبات التحويل في الطلب الواحد
const LIMIT_DETAIL_IMAGES    = 10000;   // عدد صور التفاصيل في الطلب الواحد
const LIMIT_ITEM_QTY         = 9999;    // أقصى كمية للمنتج الواحد

/* ---------------------------------------------------------------- إعدادات ضغط الصور */
const IMG_PROFILES = [
    'product' => ['max' => 1600, 'quality' => 82],
    'review'  => ['max' => 1100, 'quality' => 75],
    'proof'   => ['max' => 1400, 'quality' => 85],
    'detail'  => ['max' => 1400, 'quality' => 82],
];
const IMG_MAX_BYTES  = 10 * 1024 * 1024;  // أقصى حجم للصورة الأصلية
const IMG_MAX_PIXELS = 40000000;          // حماية من الصور الضخمة جدًا

/* ---------------------------------------------------------------- أدوات */
function out(array $a, int $code = 200): void {
    http_response_code($code);
    echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function bad(string $msg, int $code = 400): void { out(['ok' => false, 'msg' => $msg], $code); }
function clip($s, int $n): string {
    $s = trim((string)$s);
    return function_exists('mb_substr') ? mb_substr($s, 0, $n) : substr($s, 0, $n);
}
function ensure_dirs(): void {
    foreach ([DATA_DIR, UPLOAD_DIR] as $d) {
        if (!is_dir($d)) @mkdir($d, 0755, true);
    }
    $ht = DATA_DIR . '/.htaccess';
    if (!file_exists($ht)) {
        @file_put_contents($ht, "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n");
    }
    $uh = UPLOAD_DIR . '/.htaccess';
    if (!file_exists($uh)) {
        @file_put_contents($uh, "Options -Indexes\n<FilesMatch \"\\.(php|phtml|phar|pl|py|cgi)$\">\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n</FilesMatch>\n");
    }
}
function jread(string $name, $default) {
    $f = DATA_DIR . '/' . $name . '.json';
    if (!is_file($f)) return $default;
    $j = json_decode((string)file_get_contents($f), true);
    return $j === null ? $default : $j;
}
/** قراءة + تعديل + كتابة بقفل (الدالة بترجّع [البيانات الجديدة, النتيجة]) */
function jupdate(string $name, $default, callable $fn) {
    $f = DATA_DIR . '/' . $name . '.json';
    $fh = @fopen($f, 'c+');
    if (!$fh) bad('تعذر الوصول للتخزين على السيرفر', 500);
    flock($fh, LOCK_EX);
    $raw = stream_get_contents($fh);
    $data = ($raw === false || $raw === '') ? $default : json_decode($raw, true);
    if ($data === null) $data = $default;
    $res = $fn($data);
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($res[0], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    return $res[1];
}
function rate_ok(string $key, int $max, int $win): bool {
    return (bool)jupdate('rate', [], function ($d) use ($key, $max, $win) {
        $now = time();
        foreach ($d as $k => $v) {
            if ($now - $v[1] > $v[2]) unset($d[$k]);
        }
        $e = $d[$key] ?? [0, $now, $win];
        if ($now - $e[1] > $win) $e = [0, $now, $win];
        $e[0]++;
        $d[$key] = $e;
        return [$d, $e[0] <= $max];
    });
}
function is_admin(): bool { return !empty($_SESSION['admin']); }
function need_admin(): void { if (!is_admin()) bad('غير مصرح', 401); }
function norm_phone($p): string { return preg_replace('/\s+/', '', (string)$p); }
function valid_phone($p): bool { return (bool)preg_match('/^(\+?20|0)?1[0125]\d{8}$/', norm_phone($p)); }

/* ---------------------------------------------------------------- حسابات العميلات */
function user_public(array $u): array {
    return [
        'id' => (string)$u['id'], 'name' => (string)($u['name'] ?? ''), 'email' => (string)($u['email'] ?? ''),
        'phone' => (string)($u['phone'] ?? ''), 'picture' => (string)($u['picture'] ?? ''),
        'saved' => (isset($u['saved']) && is_array($u['saved']) && $u['saved']) ? $u['saved'] : null
    ];
}
/** العميلة الداخلة حاليًا: من الجلسة، أو من كوكي "افتكريني" (90 يوم) */
function current_user(): ?array {
    $users = jread('users', []);
    $uid = (string)($_SESSION['uid'] ?? '');
    if ($uid !== '') {
        foreach ($users as $u) { if ((string)($u['id'] ?? '') === $uid) return $u; }
    }
    $tok = (string)($_COOKIE['leyla_ut'] ?? '');
    if (preg_match('/^[a-f0-9]{64}$/', $tok)) {
        $h = hash('sha256', $tok);
        foreach ($users as $u) {
            foreach ((array)($u['tokens'] ?? []) as $t) {
                if (hash_equals((string)($t['h'] ?? ''), $h)) { $_SESSION['uid'] = (string)$u['id']; return $u; }
            }
        }
    }
    return null;
}
function user_cookie(string $value, int $expires): void {
    setcookie('leyla_ut', $value, [
        'expires' => $expires, 'path' => '/', 'httponly' => true,
        'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS'])
    ]);
}
/** تسجيل دخول العميلة: جلسة + كوكي بتخليها داخلة من أي مرة تفتح فيها الموقع */
function remember_user(string $uid): void {
    $tok = bin2hex(random_bytes(32));
    $h = hash('sha256', $tok);
    jupdate('users', [], function ($d) use ($uid, $h) {
        foreach ($d as $k => $u) {
            if ((string)($u['id'] ?? '') === $uid) {
                $t = (array)($u['tokens'] ?? []);
                $t[] = ['h' => $h, 't' => time()];
                $d[$k]['tokens'] = array_slice($t, -10);
            }
        }
        return [$d, true];
    });
    $_SESSION['uid'] = $uid;
    user_cookie($tok, time() + 90 * 86400);
}
function http_json(string $url, array $headers = []): ?array {
    if (!function_exists('curl_init')) return null;
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_HTTPHEADER => $headers]);
    $res = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    $j = json_decode((string)$res, true);
    return ($code === 200 && is_array($j)) ? $j : null;
}
/** بيتأكد من توكن جوجل (إنه لموقعنا بالذات) وبيرجّع بيانات الحساب */
function google_profile(string $token): ?array {
    if (!defined('GOOGLE_CLIENT_ID') || GOOGLE_CLIENT_ID === '') return null;
    $ti = http_json('https://oauth2.googleapis.com/tokeninfo?access_token=' . rawurlencode($token));
    if (!$ti) return null;
    if ((string)($ti['aud'] ?? '') !== GOOGLE_CLIENT_ID && (string)($ti['azp'] ?? '') !== GOOGLE_CLIENT_ID) return null;
    $ui = http_json('https://openidconnect.googleapis.com/v1/userinfo', ['Authorization: Bearer ' . $token]);
    if (!$ui || empty($ui['sub']) || empty($ui['email'])) return null;
    if (!empty($ti['sub']) && (string)$ti['sub'] !== (string)$ui['sub']) return null;
    $ev = $ui['email_verified'] ?? false;
    if ($ev !== true && $ev !== 'true') return null;
    return $ui;
}

/* ---------------------------------------------------------------- الصور (مع الضغط) */

/** تصغير + ضغط بـ GD. بترجّع [البيانات, الامتداد] أو null لو GD مش متاحة */
function image_compress(string $bin, int $type, array $p): ?array {
    if (!function_exists('imagecreatefromstring')) return null;
    @ini_set('memory_limit', '256M');

    $src = @imagecreatefromstring($bin);
    if (!$src) return null;

    // تصحيح اتجاه صور الموبايل (EXIF)
    if ($type === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
        $ex  = @exif_read_data('data://image/jpeg;base64,' . base64_encode($bin));
        $deg = [3 => 180, 6 => -90, 8 => 90][$ex['Orientation'] ?? 1] ?? 0;
        if ($deg) {
            $r = imagerotate($src, $deg, 0);
            if ($r) { imagedestroy($src); $src = $r; }
        }
    }

    $w = imagesx($src);
    $h = imagesy($src);
    $scale = min(1, $p['max'] / max($w, $h));
    $nw = max(1, (int)round($w * $scale));
    $nh = max(1, (int)round($h * $scale));

    $useWebp = function_exists('imagewebp');
    $dst = imagecreatetruecolor($nw, $nh);
    if ($useWebp) {
        imagealphablending($dst, false);
        imagesavealpha($dst, true);
        imagefill($dst, 0, 0, imagecolorallocatealpha($dst, 255, 255, 255, 127));
    } else {
        imagefill($dst, 0, 0, imagecolorallocate($dst, 255, 255, 255)); // خلفية بيضا للـ JPEG
    }
    imagecopyresampled($dst, $src, 0, 0, 0, 0, $nw, $nh, $w, $h);

    ob_start();
    $ok = $useWebp ? imagewebp($dst, null, $p['quality']) : imagejpeg($dst, null, $p['quality']);
    $data = (string)ob_get_clean();
    imagedestroy($src);
    imagedestroy($dst);

    if (!$ok || $data === '') return null;
    return [$data, $useWebp ? 'webp' : 'jpg'];
}

/** الدالة المركزية: بتستقبل بايتات الصورة + النوع (product/review/proof) وترجّع المسار أو null */
function save_image_bytes(string $bin, string $kind): ?string {
    if (!isset(IMG_PROFILES[$kind])) return null;
    if ($bin === '' || strlen($bin) > IMG_MAX_BYTES) return null;

    $info = @getimagesizefromstring($bin);
    if (!$info) return null;
    $map = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_GIF => 'gif', IMAGETYPE_WEBP => 'webp'];
    $type = $info[2];
    if (!isset($map[$type])) return null;
    if ($info[0] * $info[1] > IMG_MAX_PIXELS) return null;

    $dir = UPLOAD_DIR . '/' . $kind;
    if (!is_dir($dir)) @mkdir($dir, 0755, true);

    $res = image_compress($bin, $type, IMG_PROFILES[$kind]);
    if ($res === null) $res = [$bin, $map[$type]];   // لو GD مش موجودة نحفظ الأصل

    $name = bin2hex(random_bytes(12)) . '.' . $res[1];
    if (@file_put_contents($dir . '/' . $name, $res[0]) === false) return null;
    return 'uploads/' . $kind . '/' . $name;
}
function data_url_bytes(string $s): ?string {
    if (!preg_match('#^data:image/[a-z0-9.+-]+;base64,#i', $s)) return null;
    $b = base64_decode(substr($s, (int)strpos($s, ',') + 1), true);
    return $b === false ? null : $b;
}
function valid_upload_url($u, string $kind): bool {
    return is_string($u)
        && preg_match('#^uploads/' . $kind . '/[a-f0-9]{24}\.(jpg|png|webp|gif)$#', $u)
        && is_file(__DIR__ . '/' . $u);
}

/* ---------------------------------------------------------------- تليجرام */
/** سجل أخطاء تليجرام: data/tglog.txt (مفيهوش التوكن) */
function tg_log(string $m): void {
    @file_put_contents(DATA_DIR . '/tglog.txt', date('Y-m-d H:i:s') . ' ' . $m . "\n", FILE_APPEND);
}
function tg_call(string $method, array $params, ?string $file = null, string $field = 'photo'): bool {
    if (TELEGRAM_BOT_TOKEN === '' || TELEGRAM_CHAT_ID === '' || !function_exists('curl_init')) return false;
    for ($try = 0; $try < 4; $try++) {
        $p = $params;
        $ch = curl_init('https://api.telegram.org/bot' . TELEGRAM_BOT_TOKEN . '/' . $method);
        if ($file !== null) $p[$field] = new CURLFile($file);
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $p, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 40]);
        $res = curl_exec($ch);
        $err = curl_error($ch);
        curl_close($ch);
        $j = json_decode((string)$res, true);
        if (is_array($j) && !empty($j['ok'])) return true;
        $wait = (int)($j['parameters']['retry_after'] ?? 0);
        if ($wait > 0 && $wait <= 120) { sleep($wait + 1); continue; }   // تليجرام قال استني
        tg_log($method . ' FAILED: ' . ($err !== '' ? 'curl ' . $err : substr((string)$res, 0, 300)));
        return false;
    }
    return false;
}
function pay_label(string $m): string {
    return $m === 'instapay' ? 'Instapay' : ($m === 'etisalat' ? 'Etisalat Cash' : 'Online');
}
function order_message(array $o): string {
    $a = $o['address'];
    $addr = implode('، ', array_filter([
        $a['street'],
        $a['building'] !== '' ? 'عمارة ' . $a['building'] : '',
        $a['floor'] !== '' ? 'دور ' . $a['floor'] : '',
        $a['apt'] !== '' ? 'شقة ' . $a['apt'] : '',
        $a['district'],
        $a['area'],
        GOV[$a['gov']] ?? $a['gov']
    ]));
    $L = [];
    $L[] = '🔔 إشعار طلب جديد من موقع ' . STORE_NAME;
    $L[] = 'كود الطلب: #' . $o['id'];
    $L[] = 'الوقت: ' . date('Y/m/d H:i', strtotime($o['createdAt']));
    $L[] = '';
    $L[] = '— بيانات العميلة —';
    $L[] = 'الاسم: ' . $a['name'];
    $L[] = 'رقم الهاتف الأول (تواصل وشركة الشحن): ' . $a['phone'];
    $L[] = 'رقم الواتساب الثاني: ' . $a['phone2'];
    $L[] = 'العنوان: ' . $addr;
    $L[] = '';
    $L[] = '— المنتجات —';
    foreach ($o['items'] as $n => $i) {
        $L[] = ($n + 1) . ') ' . $i['name']
            . ($i['variant'] !== '' ? "\n ↳ " . $i['variant'] : '')
            . "\n الكمية: " . $i['qty'] . ' × ' . $i['price'] . ' = ' . ($i['qty'] * $i['price']) . ' جنيه';
    }
    $L[] = '';
    $L[] = '— الحساب —';
    $L[] = 'إجمالي المنتجات: ' . $o['subtotal'] . ' جنيه';
    if ($o['discount'] > 0) $L[] = 'خصم (' . $o['promo'] . '): -' . $o['discount'] . ' جنيه';
    $L[] = 'المطلوب تحويله (قيمة الأوردر فقط): ' . $o['total'] . ' جنيه';
    $L[] = 'الشحن: ' . ($o['shipping'] > 0 ? $o['shipping'] . ' جنيه' : 'يُحدد') . ' (يُدفع للمندوب)';
    $L[] = 'الإجمالي شامل الشحن: ' . $o['grandTotal'] . ' جنيه';
    $L[] = '';
    $L[] = '— الدفع —';
    $L[] = 'الطريقة: ' . pay_label($o['payMethod']);
    $L[] = 'محوَّل من رقم: ' . $o['senderWallet'];
    $np = $o['proof'] !== '' ? 1 + count((array)($o['proofImages'] ?? [])) : 0;
    $L[] = 'صور إثبات التحويل: ' . ($np > 0 ? $np . ' (مرفوعة مع الطلب)' : 'غير مرفقة');
    if (!empty($o['notes']) || !empty($o['detailImages'])) {
        $L[] = '';
        $L[] = '— ملاحظة —';
        if (!empty($o['notes'])) $L[] = $o['notes'];
        if (!empty($o['detailImages'])) $L[] = 'صور التفاصيل: ' . count($o['detailImages']) . ' (هتتبعت تحت)';
    }
    return implode("\n", $L);
}

/** بيبعت صورة كل منتج في الطلب (بدرجته لو متحددة) على تليجرام — من غير حد */
function send_item_photos(array $order): void {
    @set_time_limit(0);
    $all = jread('products', []);
    tg_log('order ' . $order['id'] . ': items=' . count($order['items']) . ' products_in_db=' . count($all));

    foreach ($order['items'] as $i) {
        // 1) دوري على المنتج بالـ id أو الـ SKU
        $p = null;
        foreach ($all as $x) {
            if ((string)($x['id'] ?? '') === (string)$i['id'] || (!empty($x['sku']) && (string)$x['sku'] === (string)$i['id'])) { $p = $x; break; }
        }
        // 2) لو مالقيناش، دوري بالاسم
        if (!$p) {
            foreach ($all as $x) {
                if (!empty($x['nameAr']) && (string)$x['nameAr'] === (string)$i['name']) { $p = $x; break; }
            }
        }
        if (!$p) { tg_log('SKIP no product found: id=' . $i['id'] . ' name=' . $i['name']); continue; }

        // صورة الدرجة لو متحددة، وإلا أول صورة للمنتج
        $img = '';
        $shade = (string)($i['opts']['shade'] ?? '');
        if ($shade !== '') {
            foreach ((array)($p['shades'] ?? []) as $sh) {
                if (in_array($shade, [(string)($sh['nameAr'] ?? ''), (string)($sh['nameEn'] ?? '')], true) && !empty($sh['image'])) {
                    $img = (string)$sh['image'];
                    break;
                }
            }
        }
        if ($img === '') $img = (string)($p['images'][0] ?? '');
        if ($img === '') { tg_log('SKIP no image: ' . $i['name']); continue; }
        if (strpos($img, 'data:') === 0) { tg_log('SKIP image is base64: ' . $i['name']); continue; }

        $caption = clip($i['name'] . ($i['variant'] !== '' ? "\n↳ " . $i['variant'] : '')
            . "\nالكمية: " . $i['qty'] . ' × ' . $i['price'] . ' جنيه', 900);
        $params = ['chat_id' => TELEGRAM_CHAT_ID, 'caption' => $caption];

        if (preg_match('#^https?://#i', $img)) {
            if (!tg_call('sendPhoto', $params + ['photo' => $img])) tg_log('FAIL url image: ' . $img);
        } else {
            $real = realpath(__DIR__ . '/' . ltrim($img, '/'));
            $up = realpath(UPLOAD_DIR);
            if (!$real || !$up || strpos($real, $up) !== 0) { tg_log('SKIP file missing/outside uploads: ' . $img); continue; }
            if (!tg_call('sendPhoto', $params, $real)) {
                tg_call('sendDocument', $params, $real, 'document');   // لو تليجرام رفض الصيغة كصورة
            }
        }
        usleep(300000);   // فاصل صغير عشان تليجرام ميبطّئش الإرسال
    }
}

/* ---------------------------------------------------------------- الدخول */
function admin_creds(): array {
    $c = jread('admin', null);
    if (!is_array($c)) $c = ['email_hash' => DEFAULT_ADMIN_EMAIL_HASH, 'pass_hash' => DEFAULT_ADMIN_PASS_HASH];
    return $c;
}
function check_pass(array $c, string $pass): bool {
    if (!empty($c['pass_bcrypt'])) return password_verify($pass, (string)$c['pass_bcrypt']);
    return hash_equals((string)($c['pass_hash'] ?? ''), hash('sha256', 'leyla-admin:' . $pass));
}
function check_email(array $c, string $email): bool {
    return hash_equals((string)($c['email_hash'] ?? ''), hash('sha256', 'leyla-admin-email:' . strtolower(trim($email))));
}

/* ---------------------------------------------------------------- تنظيف */
function clean_promo(array $p): ?array {
    $code = strtoupper(clip($p['code'] ?? '', 30));
    if (!preg_match('/^[A-Z0-9_-]{1,30}$/', $code)) return null;
    $type = ($p['type'] ?? '') === 'percent' ? 'percent' : 'fixed';
    $value = (float)($p['value'] ?? 0);
    if ($value <= 0 || ($type === 'percent' && $value > 100)) return null;
    $scope = in_array($p['scope'] ?? 'all', ['all', 'products', 'categories'], true) ? $p['scope'] : 'all';
    $skus = [];
    foreach ((array)($p['skus'] ?? []) as $s) {
        $s = strtoupper(clip($s, 40));
        if ($s !== '') $skus[] = $s;
    }
    $cats = [];
    foreach ((array)($p['cats'] ?? []) as $c) {
        $c = clip($c, 40);
        if ($c !== '') $cats[] = $c;
    }
    return [
        'id' => clip($p['id'] ?? ('pr' . bin2hex(random_bytes(4))), 30),
        'code' => $code,
        'type' => $type,
        'value' => $value,
        'scope' => $scope,
        'skus' => array_slice($skus, 0, 200),
        'cats' => array_slice($cats, 0, 40),
        'minOrder' => max(0, (float)($p['minOrder'] ?? 0)),
        'max' => max(0, (float)($p['max'] ?? 0)),
        'active' => ($p['active'] ?? true) !== false
    ];
}
function public_reviews(array $list, bool $admin): array {
    if ($admin) return $list;
    $cu = current_user();
    $me = $cu ? (string)$cu['id'] : '';
    return array_map(function ($r) use ($me) {
        $mine = $me !== '' && (string)($r['uid'] ?? '') === $me;
        unset($r['phone'], $r['uid']);
        if ($mine) $r['mine'] = true;
        return $r;
    }, $list);
}

/* ===================================================================== */
ensure_dirs();
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();

$action = (string)($_GET['action'] ?? '');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$in = [];
if ($method === 'POST') {
    if (($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'leyla') bad('forbidden', 403);
    $in = json_decode((string)file_get_contents('php://input'), true);
    if (!is_array($in)) $in = [];
}

switch ($action) {

    /* فحص سريع: افتحي api.php?action=ping في المتصفح */
    case 'ping':
        out([
            'ok' => true,
            'php' => PHP_VERSION,
            'curl' => function_exists('curl_init'),
            'gd' => function_exists('imagecreatefromstring'),
            'webp' => function_exists('imagewebp'),
            'exif' => function_exists('exif_read_data'),
            'telegram_configured' => TELEGRAM_BOT_TOKEN !== '' && TELEGRAM_CHAT_ID !== '',
            'google_configured' => defined('GOOGLE_CLIENT_ID') && GOOGLE_CLIENT_ID !== '',
            'data_writable' => is_writable(DATA_DIR),
            'uploads_writable' => is_writable(UPLOAD_DIR)
        ]);

    case 'bootstrap': {
        $admin = is_admin();
        $products = jread('products', []);
        if (!$admin) $products = array_values(array_filter($products, function ($p) { return empty($p['hidden']); }));
        $cu = current_user();
        out([
            'ok' => true,
            'admin' => $admin,
            'user' => $cu ? user_public($cu) : null,
            'googleClientId' => defined('GOOGLE_CLIENT_ID') ? (string)GOOGLE_CLIENT_ID : '',
            'products' => $products,
            'reviews' => public_reviews(jread('reviews', []), $admin),
            'promos' => $admin ? jread('promos', []) : []
        ]);
    }

    case 'login': {
        if (!rate_ok('login|' . $ip, 10, 900)) out(['ok' => false, 'error' => 'rate'], 429);
        $c = admin_creds();
        if (check_email($c, (string)($in['email'] ?? '')) && check_pass($c, (string)($in['pass'] ?? ''))) {
            session_regenerate_id(true);
            $_SESSION['admin'] = true;
            out(['ok' => true]);
        }
        usleep(600000);
        out(['ok' => false, 'error' => 'bad'], 401);
    }

    /* دخول موحّد: لو الإيميل هو إيميل المالكة بيدخلها الإدارة، غير كده بيدخل عميلة */
    case 'signin': {
        $email = strtolower(clip($in['email'] ?? '', 120));
        $pass = (string)($in['pass'] ?? '');
        $c = admin_creds();
        if (check_email($c, $email)) {
            if (!rate_ok('login|' . $ip, 10, 900)) out(['ok' => false, 'error' => 'rate'], 429);
            if (check_pass($c, $pass)) {
                session_regenerate_id(true);
                $_SESSION['admin'] = true;
                out(['ok' => true, 'admin' => true]);
            }
            usleep(600000);
            out(['ok' => false, 'error' => 'bad'], 401);
        }
        if (!rate_ok('ulogin|' . $ip, 100, 900) || !rate_ok('ulogin|' . $email, 10, 900)) out(['ok' => false, 'error' => 'rate'], 429);
        $found = null;
        foreach (jread('users', []) as $u) {
            if (strtolower((string)($u['email'] ?? '')) === $email) { $found = $u; break; }
        }
        if ($found && empty($found['pass_bcrypt'])) out(['ok' => false, 'error' => 'google'], 401);
        if ($found && password_verify($pass, (string)$found['pass_bcrypt'])) {
            remember_user((string)$found['id']);
            out(['ok' => true, 'user' => user_public($found)]);
        }
        usleep(400000);
        out(['ok' => false, 'error' => 'bad'], 401);
    }

    case 'signup': {
        if (!rate_ok('signup|' . $ip, 20, 3600)) bad('محاولات كتير، جربي بعد شوية', 429);
        $name = clip($in['name'] ?? '', 80);
        $email = strtolower(clip($in['email'] ?? '', 120));
        $phone = norm_phone($in['phone'] ?? '');
        $pass = (string)($in['pass'] ?? '');
        if ($name === '' || $email === '' || $phone === '' || $pass === '') bad('من فضلك املئي كل الخانات');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) bad('الإيميل غير صحيح');
        if (!valid_phone($phone)) bad('رقم الهاتف غير صحيح');
        if (strlen($pass) < 6 || strlen($pass) > 200) bad('كلمة المرور لازم تكون 6 حروف على الأقل');
        $new = [
            'id' => 'u_' . bin2hex(random_bytes(6)), 'name' => $name, 'email' => $email, 'phone' => $phone,
            'pass_bcrypt' => password_hash($pass, PASSWORD_DEFAULT), 'createdAt' => date('c'), 'tokens' => []
        ];
        $made = jupdate('users', [], function ($d) use ($new) {
            foreach ($d as $u) {
                if (strtolower((string)($u['email'] ?? '')) === $new['email']) return [$d, false];
            }
            $d[] = $new;
            return [$d, true];
        });
        if (!$made) out(['ok' => false, 'error' => 'exists'], 409);
        remember_user($new['id']);
        out(['ok' => true, 'user' => user_public($new)]);
    }

    case 'google_login': {
        if (!rate_ok('google|' . $ip, 200, 3600)) bad('محاولات كتير، جربي بعد شوية', 429);
        if (!defined('GOOGLE_CLIENT_ID') || GOOGLE_CLIENT_ID === '') bad('تسجيل Google لسه مش متفعّل', 503);
        $tok = (string)($in['access_token'] ?? '');
        if ($tok === '' || strlen($tok) > 4096) bad('بيانات غير صالحة');
        $g = google_profile($tok);
        if (!$g) bad('مقدرناش نتأكد من حساب Google، جربي تاني', 401);
        $sub = (string)$g['sub'];
        $email = strtolower((string)$g['email']);
        $name = clip($g['name'] ?? $email, 80);
        $pic = clip($g['picture'] ?? '', 300);
        $u = jupdate('users', [], function ($d) use ($sub, $email, $name, $pic) {
            foreach ($d as $k => $u) {
                if ((string)($u['google_sub'] ?? '') === $sub || strtolower((string)($u['email'] ?? '')) === $email) {
                    // أول ربط بجوجل لحساب إيميل: جوجل أكدت إن الإيميل بتاعها، فبنشيل أي باسورد اتحط قبل كده (حماية من حد سجل بإيميلها)
                    if ((string)($u['google_sub'] ?? '') === '') unset($d[$k]['pass_bcrypt']);
                    $d[$k]['google_sub'] = $sub;
                    if ($pic !== '') $d[$k]['picture'] = $pic;
                    if (empty($d[$k]['name'])) $d[$k]['name'] = $name;
                    return [$d, $d[$k]];
                }
            }
            $new = [
                'id' => 'u_' . bin2hex(random_bytes(6)), 'name' => $name, 'email' => $email, 'phone' => '',
                'google_sub' => $sub, 'picture' => $pic, 'createdAt' => date('c'), 'tokens' => []
            ];
            $d[] = $new;
            return [$d, $new];
        });
        remember_user((string)$u['id']);
        out(['ok' => true, 'user' => user_public($u)]);
    }

    /* تعديل بيانات العميلة وعنوانها المحفوظ (بيتعبّى لوحده في إتمام الطلب) */
    case 'update_profile': {
        $cu = current_user();
        if (!$cu) out(['ok' => false, 'error' => 'auth'], 401);
        $uid = (string)$cu['id'];
        $upd = [];
        if (array_key_exists('name', $in)) {
            $n = clip($in['name'], 80);
            if ($n === '') bad('الاسم مطلوب');
            $upd['name'] = $n;
        }
        if (array_key_exists('phone', $in)) {
            $ph = norm_phone($in['phone']);
            if ($ph !== '' && !valid_phone($ph)) bad('رقم الهاتف غير صحيح');
            $upd['phone'] = $ph;
        }
        if (isset($in['saved']) && is_array($in['saved'])) {
            $sv0 = $in['saved'];
            $sv = [
                'name' => clip($sv0['name'] ?? '', 80), 'gov' => clip($sv0['gov'] ?? '', 40),
                'area' => clip($sv0['area'] ?? '', 80), 'street' => clip($sv0['street'] ?? '', 120),
                'district' => clip($sv0['district'] ?? '', 80), 'building' => clip($sv0['building'] ?? '', 30),
                'floor' => clip($sv0['floor'] ?? '', 30), 'apt' => clip($sv0['apt'] ?? '', 30),
                'phone' => norm_phone($sv0['phone'] ?? ''), 'phone2' => norm_phone($sv0['phone2'] ?? ''),
                'senderWallet' => norm_phone($sv0['senderWallet'] ?? '')
            ];
            if ($sv['gov'] !== '' && !isset(GOV[$sv['gov']])) bad('المحافظة غير صحيحة');
            foreach (['phone', 'phone2', 'senderWallet'] as $f) {
                if ($sv[$f] !== '' && !valid_phone($sv[$f])) bad('رقم الهاتف غير صحيح');
            }
            $upd['saved'] = $sv;
        }
        $res = jupdate('users', [], function ($d) use ($uid, $upd) {
            foreach ($d as $k => $u) {
                if ((string)($u['id'] ?? '') === $uid) {
                    foreach ($upd as $f => $v) $d[$k][$f] = $v;
                    return [$d, $d[$k]];
                }
            }
            return [$d, null];
        });
        if (!$res) out(['ok' => false, 'error' => 'auth'], 401);
        out(['ok' => true, 'user' => user_public($res)]);
    }

    case 'user_logout': {
        $cu = current_user();
        $tok = (string)($_COOKIE['leyla_ut'] ?? '');
        if ($cu && preg_match('/^[a-f0-9]{64}$/', $tok)) {
            $h = hash('sha256', $tok);
            $cid = (string)$cu['id'];
            jupdate('users', [], function ($d) use ($cid, $h) {
                foreach ($d as $k => $u) {
                    if ((string)($u['id'] ?? '') === $cid) {
                        $d[$k]['tokens'] = array_values(array_filter((array)($u['tokens'] ?? []), function ($t) use ($h) {
                            return !hash_equals((string)($t['h'] ?? ''), $h);
                        }));
                    }
                }
                return [$d, true];
            });
        }
        unset($_SESSION['uid']);
        user_cookie('', time() - 3600);
        out(['ok' => true]);
    }

    /* طلبات العميلة الداخلة (وبيربط طلبات الجهاز القديمة بحسابها) */
    case 'my_orders': {
        $cu = current_user();
        if (!$cu) out(['ok' => false, 'error' => 'auth'], 401);
        $uid = (string)$cu['id'];
        $claim = array_slice(array_map('strval', (array)($in['claim'] ?? [])), 0, 100);
        if ($claim && rate_ok('claim|' . $uid, 30, 3600)) {
            jupdate('orders', [], function ($d) use ($claim, $uid) {
                foreach ($d as $k => $o) {
                    if (empty($o['userId']) && in_array((string)$o['id'], $claim, true)) $d[$k]['userId'] = $uid;
                }
                return [$d, true];
            });
        }
        $mine = [];
        foreach (jread('orders', []) as $o) {
            if ((string)($o['userId'] ?? '') === $uid) {
                unset($o['proof'], $o['proofImages'], $o['tg'], $o['userId']);
                $mine[] = $o;
            }
        }
        out(['ok' => true, 'orders' => $mine]);
    }

    case 'logout':
        $_SESSION = [];
        session_destroy();
        out(['ok' => true]);

    case 'change_admin': {
        need_admin();
        $c = admin_creds();
        if (!check_pass($c, (string)($in['cur'] ?? ''))) bad('كلمة المرور الحالية غلط');
        $ne = strtolower(trim((string)($in['newEmail'] ?? '')));
        $np = (string)($in['newPass'] ?? '');
        if ($ne === '' && $np === '') bad('اكتبي إيميل جديد أو كلمة مرور جديدة');
        if ($ne !== '' && !filter_var($ne, FILTER_VALIDATE_EMAIL)) bad('الإيميل الجديد غير صحيح');
        if ($np !== '' && strlen($np) < 6) bad('كلمة المرور الجديدة لازم تكون 6 حروف على الأقل');
        $new = ['email_hash' => $ne !== '' ? hash('sha256', 'leyla-admin-email:' . $ne) : $c['email_hash']];
        if ($np !== '') $new['pass_bcrypt'] = password_hash($np, PASSWORD_DEFAULT);
        elseif (!empty($c['pass_bcrypt'])) $new['pass_bcrypt'] = $c['pass_bcrypt'];
        else $new['pass_hash'] = $c['pass_hash'];
        jupdate('admin', null, function ($d) use ($new) { return [$new, true]; });
        out(['ok' => true]);
    }

    /* رفع صورة: JSON فيه data (data URL) و kind — الضغط بيحصل تلقائيًا في save_image_bytes */
    case 'upload': {
        $kind = (string)($in['kind'] ?? '');
        if (!in_array($kind, ['proof', 'review', 'product', 'detail'], true)) bad('نوع غير صالح');
        if ($kind === 'product') need_admin();
        elseif (!rate_ok('upload|' . $ip, LIMIT_UPLOADS_PER_HOUR, 3600)) bad('رفع صور كتير، جربي بعد شوية', 429);
        $bin = data_url_bytes((string)($in['data'] ?? ''));
        if ($bin === null) bad('الصورة غير صالحة');
        $url = save_image_bytes($bin, $kind);
        if ($url === null) bad('مقدرناش نقبل الصورة دي، جربي صورة JPG أو PNG');
        out(['ok' => true, 'url' => $url]);
    }

    case 'save_products': {
        need_admin();
        $list = $in['products'] ?? null;
        if (!is_array($list) || count($list) > LIMIT_PRODUCTS) bad('بيانات غير صالحة');
        $clean = [];
        foreach ($list as $p) {
            if (!is_array($p) || empty($p['id']) || empty($p['cat'])) continue;
            $imgs = [];
            foreach ((array)($p['images'] ?? []) as $im) {
                $im = (string)$im;
                if (strpos($im, 'data:image') === 0) {
                    $b = data_url_bytes($im);
                    $u = $b !== null ? save_image_bytes($b, 'product') : null;
                    if ($u) $imgs[] = $u;
                } elseif ($im !== '') $imgs[] = $im;
            }
            $p['images'] = $imgs;
            if (!empty($p['shades']) && is_array($p['shades'])) {
                foreach ($p['shades'] as $k => $sh) {
                    $si = (string)($sh['image'] ?? '');
                    if (strpos($si, 'data:image') === 0) {
                        $b = data_url_bytes($si);
                        $u = $b !== null ? save_image_bytes($b, 'product') : null;
                        $p['shades'][$k]['image'] = $u ?: '';
                    }
                }
            }
            $clean[] = $p;
        }
        jupdate('products', [], function ($d) use ($clean) { return [$clean, true]; });
        out(['ok' => true, 'products' => $clean]);
    }

    case 'save_promos': {
        need_admin();
        $clean = [];
        foreach ((array)($in['promos'] ?? []) as $p) {
            if (is_array($p) && ($c = clean_promo($p))) $clean[] = $c;
        }
        jupdate('promos', [], function ($d) use ($clean) { return [$clean, true]; });
        out(['ok' => true]);
    }

    /* كود الخصم: بنرجّع قاعدة الكود اللي العميلة كتبته بس */
    case 'promo': {
        if (!rate_ok('promo|' . $ip, 60, 3600)) bad('محاولات كتير، جربي بعد شوية', 429);
        $code = strtoupper(clip($in['code'] ?? '', 30));
        foreach (jread('promos', []) as $p) {
            if (strtoupper((string)$p['code']) === $code && ($p['active'] ?? true) !== false) {
                out(['ok' => true, 'rule' => [
                    'code' => $p['code'], 'type' => $p['type'], 'value' => $p['value'],
                    'scope' => $p['scope'] ?? 'all', 'skus' => $p['skus'] ?? [], 'cats' => $p['cats'] ?? [],
                    'minOrder' => $p['minOrder'] ?? 0, 'max' => $p['max'] ?? 0, 'active' => true
                ]]);
            }
        }
        out(['ok' => false]);
    }

    case 'add_review': {
        if (!rate_ok('review|' . $ip, 4, 3600)) bad('بعتّي آراء كتير، جربي بعد شوية', 429);
        $name = clip($in['name'] ?? '', 60);
        $rating = (int)($in['rating'] ?? 0);
        if ($name === '' || $rating < 1 || $rating > 5) bad('من فضلك املئي الاسم والتقييم');
        if (!valid_phone($in['phone'] ?? '')) bad('رقم الهاتف غير صحيح');
        $photos = [];
        foreach (array_slice((array)($in['photos'] ?? []), 0, 3) as $u) {
            if (valid_upload_url($u, 'review')) $photos[] = $u;
        }
        $r = [
            'id' => 'rev_' . bin2hex(random_bytes(6)),
            'name' => $name,
            'date' => date('Y-m-d'),
            'rating' => $rating,
            'text' => clip($in['text'] ?? '', 500),
            'photos' => $photos,
            'phone' => norm_phone($in['phone']),
            'uid' => ($cu0 = current_user()) ? (string)$cu0['id'] : ''
        ];
        $list = jupdate('reviews', [], function ($d) use ($r) {
            array_unshift($d, $r);
            return [array_slice($d, 0, LIMIT_SAVED_REVIEWS), $d];
        });
        out(['ok' => true, 'reviews' => public_reviews(jread('reviews', []), false)]);
    }

    case 'delete_review': {
        need_admin();
        $id = (string)($in['id'] ?? '');
        jupdate('reviews', [], function ($d) use ($id) {
            return [array_values(array_filter($d, function ($r) use ($id) { return (string)($r['id'] ?? '') !== $id; })), true];
        });
        out(['ok' => true, 'reviews' => jread('reviews', [])]);
    }

    case 'submit_order': {
        if (!rate_ok('order|' . $ip, LIMIT_ORDERS_PER_HOUR, 3600)) bad('محاولات كتير، جربي بعد شوية', 429);
        $o = $in['order'] ?? null;
        if (!is_array($o)) bad('طلب غير صالح');
        $a = is_array($o['address'] ?? null) ? $o['address'] : [];
        $addr = [
            'name' => clip($a['name'] ?? '', 80),
            'gov' => clip($a['gov'] ?? '', 40),
            'area' => clip($a['area'] ?? '', 80),
            'street' => clip($a['street'] ?? '', 120),
            'district' => clip($a['district'] ?? '', 80),
            'building' => clip($a['building'] ?? '', 30),
            'floor' => clip($a['floor'] ?? '', 30),
            'apt' => clip($a['apt'] ?? '', 30),
            'phone' => norm_phone($a['phone'] ?? ''),
            'phone2' => norm_phone($a['phone2'] ?? ''),
            'country' => 'Egypt',
            'fulfillment' => 'delivery'
        ];
        foreach (['name', 'gov', 'area', 'street'] as $k) {
            if ($addr[$k] === '') bad('من فضلك املئي كل بيانات العنوان');
        }
        if (!isset(GOV[$addr['gov']])) bad('المحافظة غير صحيحة');
        if (!valid_phone($addr['phone']) || !valid_phone($addr['phone2'])) bad('أرقام الهاتف غير صحيحة');
        $notes = clip($o['notes'] ?? '', 300);
        $detailImgs = [];
        foreach (array_slice((array)($o['detailImages'] ?? []), 0, LIMIT_DETAIL_IMAGES) as $di) {
            if (valid_upload_url($di, 'detail')) $detailImgs[] = $di;
        }
        $wallet = norm_phone($o['senderWallet'] ?? '');
        if (!valid_phone($wallet)) bad('رقم المحفظة المحوَّل منها غير صحيح');
        $proof = (string)($o['proof'] ?? '');
        if (!valid_upload_url($proof, 'proof')) bad('صورة إثبات التحويل مطلوبة');
        $proofImgs = [];
        foreach (array_slice((array)($o['proofImages'] ?? []), 0, LIMIT_PROOF_IMAGES - 1) as $pi) {
            if (valid_upload_url($pi, 'proof') && $pi !== $proof && !in_array($pi, $proofImgs, true)) $proofImgs[] = $pi;
        }

        $items = [];
        $subtotal = 0.0;
        foreach ((array)($o['items'] ?? []) as $i) {
            if (!is_array($i)) continue;
            $qty = (int)($i['qty'] ?? 0);
            $price = (float)($i['price'] ?? 0);
            if ($qty < 1 || $qty > LIMIT_ITEM_QTY || $price < 0 || $price > 1000000) continue;
            $opts = [];
            foreach (array_slice((array)($i['opts'] ?? []), 0, 100, true) as $k => $v) {
                $opts[clip((string)$k, 20)] = clip(is_scalar($v) ? (string)$v : '', 60);
            }
            $items[] = [
                'id' => clip($i['id'] ?? '', 40),
                'name' => clip($i['name'] ?? '', 150),
                'qty' => $qty,
                'price' => $price,
                'opts' => $opts,
                'variant' => clip($i['variant'] ?? '', 200)
            ];
            $subtotal += $qty * $price;
        }
        if (!$items) bad('السلة فاضية');

        // التحقق من كود الخصم على السيرفر
        $promo = strtoupper(clip($o['promo'] ?? '', 30));
        $discount = max(0.0, (float)($o['discount'] ?? 0));
        $rule = null;
        if ($promo !== '') {
            foreach (jread('promos', []) as $p) {
                if (strtoupper((string)$p['code']) === $promo && ($p['active'] ?? true) !== false) $rule = $p;
            }
            if (!$rule) {
                $promo = '';
                $discount = 0.0;
            } else {
                $cap = ($rule['type'] ?? '') === 'percent'
                    ? ceil($subtotal * (float)$rule['value'] / 100)
                    : (float)$rule['value'];
                if (!empty($rule['max'])) $cap = min($cap, (float)$rule['max']);
                $discount = min($discount, $cap);
            }
        } else {
            $discount = 0.0;
        }
        $discount = min($discount, $subtotal);
        $total = $subtotal - $discount;
        $shipping = min(500.0, max(0.0, (float)($o['shipping'] ?? 0)));
        $method = in_array($o['payMethod'] ?? '', ['instapay', 'etisalat'], true) ? $o['payMethod'] : 'instapay';
        $now = date('c');
        $idIn = strtoupper((string)($o['id'] ?? ''));

        $cu = current_user();
        $uid = $cu ? (string)$cu['id'] : '';

        $order = jupdate('orders', [], function ($d) use ($idIn, $now, $addr, $wallet, $proof, $items, $subtotal, $discount, $promo, $total, $shipping, $method, $uid, $notes, $detailImgs, $proofImgs) {
            $ids = array_column($d, 'id');
            $id = preg_match('/^[A-Z0-9]{3,12}$/', $idIn) ? $idIn : '';
            while ($id === '' || in_array($id, $ids, true)) $id = strtoupper(substr(bin2hex(random_bytes(5)), 0, 7));
            $ord = [
                'id' => $id, 'createdAt' => $now, 'expectedAt' => date('c', time() + 8 * 86400),
                'status' => 'pending', 'payMethod' => $method, 'payOption' => 'full', 'payStatus' => 'pending',
                'fulfillment' => 'delivery', 'address' => $addr, 'senderWallet' => $wallet, 'proof' => $proof,
                'promo' => $promo, 'discount' => $discount, 'items' => $items, 'subtotal' => $subtotal,
                'shipping' => $shipping, 'total' => $total, 'dueNow' => $total, 'grandTotal' => $total + $shipping,
                'userId' => $uid, 'notes' => $notes, 'detailImages' => $detailImgs, 'proofImages' => $proofImgs
            ];
            array_unshift($d, $ord);
            return [array_slice($d, 0, LIMIT_SAVED_ORDERS), $ord];
        });

        // أول طلب للعميلة: العنوان بيتحفظ في حسابها وبيتعبّى لوحده بعد كده
        if ($uid !== '') {
            $svd = $addr;
            unset($svd['country'], $svd['fulfillment']);
            $svd['senderWallet'] = $wallet;
            jupdate('users', [], function ($d) use ($uid, $svd) {
                foreach ($d as $k => $u) {
                    if ((string)($u['id'] ?? '') === $uid && empty($u['saved'])) {
                        $d[$k]['saved'] = $svd;
                        if (empty($u['phone'])) $d[$k]['phone'] = $svd['phone'];
                    }
                }
                return [$d, true];
            });
        }

        // نرد على العميلة فورًا، وبعدين نكمل إرسال تليجرام في الخلفية
        ignore_user_abort(true);
        @set_time_limit(0);
        $resp = json_encode(['ok' => true, 'id' => $order['id'], 'createdAt' => $order['createdAt']], JSON_UNESCAPED_UNICODE);
        session_write_close();
        http_response_code(200);
        header('Content-Length: ' . strlen($resp));
        header('Connection: close');
        echo $resp;
        while (ob_get_level() > 0) { @ob_end_flush(); }
        flush();
        if (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
        elseif (function_exists('litespeed_finish_request')) litespeed_finish_request();

        // رسالة الطلب، ثم إثبات التحويل، ثم صور المنتجات (الصور بتتبعت حتى لو الرسالة فشلت)
        $tg = tg_call('sendMessage', ['chat_id' => TELEGRAM_CHAT_ID, 'text' => order_message($order), 'disable_web_page_preview' => 'true']);
        tg_call('sendPhoto', [
            'chat_id' => TELEGRAM_CHAT_ID,
            'caption' => '📎 إثبات التحويل' . ($proofImgs ? ' (1 من ' . (1 + count($proofImgs)) . ')' : '') . ' — طلب #' . $order['id'] . "\nمحوَّل من: " . $wallet
        ], __DIR__ . '/' . $proof);
        foreach ($proofImgs as $n => $pi) {
            tg_call('sendPhoto', [
                'chat_id' => TELEGRAM_CHAT_ID,
                'caption' => '📎 إثبات التحويل (' . ($n + 2) . ' من ' . (1 + count($proofImgs)) . ') — طلب #' . $order['id']
            ], __DIR__ . '/' . $pi);
        }
        send_item_photos($order);
        foreach ($detailImgs as $n => $di) {
            tg_call('sendPhoto', [
                'chat_id' => TELEGRAM_CHAT_ID,
                'caption' => '🖼 تفاصيل الطلب #' . $order['id'] . ' — صورة ' . ($n + 1) . ' من ' . count($detailImgs)
            ], __DIR__ . '/' . $di);
        }

        // نسجّل هل الإشعار وصل ولا لأ (بيظهر تحذير في لوحة الإدارة لو لأ)
        $oid = $order['id'];
        jupdate('orders', [], function ($d) use ($oid, $tg) {
            foreach ($d as $k => $o) {
                if ((string)$o['id'] === $oid) { $d[$k]['tg'] = $tg; }
            }
            return [$d, true];
        });
        exit;
    }

    case 'list_orders':
        need_admin();
        out(['ok' => true, 'orders' => jread('orders', [])]);

    case 'set_order_status': {
        need_admin();
        $id = (string)($in['id'] ?? '');
        $st = (string)($in['status'] ?? '');
        if (!in_array($st, ORDER_STATUSES, true)) bad('حالة غير صحيحة');
        $found = jupdate('orders', [], function ($d) use ($id, $st) {
            $f = false;
            foreach ($d as $k => $o) {
                if ((string)$o['id'] === $id) { $d[$k]['status'] = $st; $f = true; }
            }
            return [$d, $f];
        });
        out(['ok' => (bool)$found]);
    }

    case 'delete_order': {
        need_admin();
        $id = (string)($in['id'] ?? '');
        $dimgs = [];
        $pimgs = [];
        $proof = jupdate('orders', [], function ($d) use ($id, &$dimgs, &$pimgs) {
            $p = '';
            $keep = [];
            foreach ($d as $o) {
                if ((string)$o['id'] === $id) { $p = (string)($o['proof'] ?? ''); $dimgs = (array)($o['detailImages'] ?? []); $pimgs = (array)($o['proofImages'] ?? []); }
                else { $keep[] = $o; }
            }
            return [$keep, $p];
        });
        foreach ($dimgs as $di) { if (valid_upload_url($di, 'detail')) @unlink(__DIR__ . '/' . $di); }
        foreach ($pimgs as $pi) { if (valid_upload_url($pi, 'proof')) @unlink(__DIR__ . '/' . $pi); }
        if ($proof !== '' && valid_upload_url($proof, 'proof')) @unlink(__DIR__ . '/' . $proof);
        out(['ok' => true]);
    }

    /* العميلة بتتابع حالة طلباتها (بالأكواد بس) */
    case 'order_status': {
        $ids = array_slice(array_map('strval', (array)($in['ids'] ?? [])), 0, 50);
        $res = [];
        foreach (jread('orders', []) as $o) {
            if (in_array((string)$o['id'], $ids, true)) $res[$o['id']] = $o['status'];
        }
        out(['ok' => true, 'statuses' => $res]);
    }

    default:
        bad('unknown action', 404);
}