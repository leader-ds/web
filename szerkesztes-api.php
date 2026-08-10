<?php

// Éles módú hibaelfojtás
error_reporting(0);
ini_set('display_errors', 0);

// Biztonsági HTTP headerek
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Referrer-Policy: strict-origin-when-cross-origin');

/**
 * MB2001 — Szerkesztés API v2
 * Token alapú hitelesítéssel, banner, vezetőség és elérhetőség kezeléssel
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, no-store');

// ── KONFIGOK ──
$ADMIN_USER = 'mb2001';
$ADMIN_PASS = 'Mb2001admin2026X';
$TOKEN_SECRET = 'mb2001_tk_2026_xK9pQ';
$BASE = rtrim(__DIR__, '/') . '/';

$action = isset($_GET['action']) ? $_GET['action'] : (isset($_POST['action']) ? $_POST['action'] : '');

// ── JSON BODY OLVASÁS ──
$rawInput = file_get_contents('php://input');
$INPUT = json_decode($rawInput, true) ?: [];

// ── TOKEN GENERÁLÁS / ELLENŐRZÉS ──
function generateToken($user, $secret) {
    $hour = floor(time() / 3600);
    return hash_hmac('sha256', $user . ':' . $hour, $secret);
}
function generateTokenPrev($user, $secret) {
    $hour = floor(time() / 3600) - 1;
    return hash_hmac('sha256', $user . ':' . $hour, $secret);
}
function validateToken($token, $user, $secret) {
    // Accept current and previous hour token (session continuity)
    return hash_equals(generateToken($user, $secret), $token)
        || hash_equals(generateTokenPrev($user, $secret), $token);
}

// ── BEJELENTKEZÉS (nincs token szükséges) ──
if ($action === 'login') {
    $user = isset($INPUT['user']) ? $INPUT['user'] : '';
    $pass = isset($INPUT['pass']) ? $INPUT['pass'] : '';
    if ($user === $ADMIN_USER && $pass === $ADMIN_PASS) {
        echo json_encode([
            'success' => true,
            'token' => generateToken($ADMIN_USER, $TOKEN_SECRET)
        ]);
    } else {
        http_response_code(401);
        echo json_encode(['error' => 'Hibás felhasználónév vagy jelszó.']);
    }
    exit;
}

// ── TOKEN HITELESÍTÉS MINDEN MÁS MŰVELETHEZ ──
$token = '';
// 1. Standard header (getallheaders - Apache)
$headers = function_exists('getallheaders') ? getallheaders() : [];
if (isset($headers['X-MB-Token'])) $token = $headers['X-MB-Token'];
if (!$token && isset($headers['x-mb-token'])) $token = $headers['x-mb-token'];
// 2. $_SERVER változó (nginx, PHP-FPM, mod_rewrite)
if (!$token && isset($_SERVER['HTTP_X_MB_TOKEN'])) $token = $_SERVER['HTTP_X_MB_TOKEN'];
// 3. GET/POST fallback
if (!$token && isset($_GET['token'])) $token = $_GET['token'];
if (!$token && isset($_POST['token'])) $token = $_POST['token'];
if (!$token && isset($INPUT['token'])) $token = $INPUT['token'];

if (!$token || !validateToken($token, $ADMIN_USER, $TOKEN_SECRET)) {
    http_response_code(401);
    echo json_encode(['error' => 'Érvénytelen vagy lejárt munkamenet. Kérjük, lépjen be újra.']);
    exit;
}

// ── ENGEDÉLYEZETT MAPPÁK ──
$ALLOWED = ['_MB_Images','_MB_Popup','_MB_Mediatar','_MB_Karrier','_MB_Karbantartas','_MB_Vezetes'];

function isAllowedPath($path) {
    global $ALLOWED;
    $path = ltrim($path, '/');
    if (strpos($path, '..') !== false) return false;
    foreach ($ALLOWED as $prefix) {
        if (strpos($path, $prefix) === 0) return true;
    }
    return false;
}

// ── LIST ──
if ($action === 'list') {
    $path = isset($_GET['path']) ? $_GET['path'] : '';
    if (!$path || !isAllowedPath($path)) {
        http_response_code(403); echo json_encode(['error' => 'Hozzáférés megtagadva.']); exit;
    }
    $fullPath = $BASE . $path;
    if (!is_dir($fullPath)) {
        http_response_code(404); echo json_encode(['error' => 'Mappa nem található.']); exit;
    }
    $cleanPath = rtrim($path, '/');
    // Általános szabály: az alulvonással kezdődő almappákat (fejlesztői/sablon mappák) elrejtjük
    // a tartalomkezelő nézetben — kivéve, ha az alulvonással kezdődő gyökér-mappa belsejében vagyunk
    // (mert a _MB_Images, _MB_Popup stb. maguk is alulvonással kezdődnek, de azok az API gyökerei).
    $items = [];
    foreach (scandir($fullPath) as $f) {
        if ($f === '.' || $f === '..') continue;
        // Elrejtjük a _ kezdetű almappákat (mint pl. _furas, _index — fejlesztői maradványok)
        if (is_dir($fullPath . '/' . $f) && $f[0] === '_') continue;
        $itemPath = rtrim($path, '/') . '/' . $f;
        $itemFull = $fullPath . '/' . $f;
        $item = ['name' => $f, 'path' => $itemPath, 'type' => is_dir($itemFull) ? 'dir' : 'file'];
        if (!is_dir($itemFull)) {
            $item['size'] = filesize($itemFull);
            $item['ext'] = strtolower(pathinfo($f, PATHINFO_EXTENSION));
            $item['modified'] = date('Y-m-d H:i', filemtime($itemFull));
        } else {
            $count = 0;
            foreach (scandir($itemFull) as $sub) {
                if ($sub !== '.' && $sub !== '..' && $sub !== '_manifest.json' && strtolower($sub) !== 'readme.md') $count++;
            }
            $item['count'] = $count;
        }
        $items[] = $item;
    }
    usort($items, function($a, $b) {
        if ($a['type'] !== $b['type']) return $a['type'] === 'dir' ? -1 : 1;
        return strcasecmp($a['name'], $b['name']);
    });
    echo json_encode($items);
    exit;
}

// ── UPLOAD ──
if ($action === 'upload') {
    $path = isset($_POST['path']) ? $_POST['path'] : '';
    if (!$path || !isAllowedPath($path)) {
        http_response_code(403); echo json_encode(['error' => 'Érvénytelen célmappa.']); exit;
    }
    $targetDir = $BASE . $path;
    if (!is_dir($targetDir)) {
        http_response_code(404); echo json_encode(['error' => 'A célmappa nem létezik.']); exit;
    }
    if (empty($_FILES['files'])) {
        http_response_code(400); echo json_encode(['error' => 'Nincs feltöltendő fájl.']); exit;
    }
    $uploaded = []; $errors = [];
    $files = $_FILES['files'];
    $count = is_array($files['name']) ? count($files['name']) : 1;
    for ($i = 0; $i < $count; $i++) {
        $name = is_array($files['name']) ? $files['name'][$i] : $files['name'];
        $tmpName = is_array($files['tmp_name']) ? $files['tmp_name'][$i] : $files['tmp_name'];
        $error = is_array($files['error']) ? $files['error'][$i] : $files['error'];
        if ($error !== UPLOAD_ERR_OK) { $errors[] = "$name: feltöltési hiba ($error)"; continue; }
        // Engedélyezett kiterjesztések whitelist
        $allowed_ext = ['jpg','jpeg','png','webp','gif','pdf','doc','docx','xls','xlsx',
                        'ppt','pptx','txt','mp4','webm','mov'];
        $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
        if (!in_array($ext, $allowed_ext)) {
            $errors[] = "$name: nem engedélyezett fájltípus (.$ext)"; continue;
        }
        // Méretkorlát: 20 MB
        $size = is_array($files['size']) ? $files['size'][$i] : $files['size'];
        if ($size > 20 * 1024 * 1024) { $errors[] = "$name: maximális méret 20 MB"; continue; }
        // Biztonságos fájlnév
        $safeName = preg_replace('/[^a-zA-Z0-9áéíóöőúüűÁÉÍÓÖŐÚÜŰ._\-\s]/', '', $name);
        $safeName = preg_replace('/\s+/', '-', trim($safeName));
        if (!$safeName) $safeName = 'file_' . time() . '.' . $ext;
        // PHP fájl végrehajtás blokkolása kiterjesztés módosítással sem
        $safeName_ext = strtolower(pathinfo($safeName, PATHINFO_EXTENSION));
        if (!in_array($safeName_ext, $allowed_ext)) { $errors[] = "$name: érvénytelen fájlnév"; continue; }
        if (strtolower($safeName) === '_manifest.json') { $errors[] = "$name: manifest felülírása nem engedélyezett"; continue; }
        $target = rtrim($targetDir, '/') . '/' . $safeName;
        if (move_uploaded_file($tmpName, $target)) {
            $uploaded[] = $safeName;
        } else {
            $errors[] = "$name: mentés sikertelen";
        }
    }
    echo json_encode(['success' => count($uploaded) > 0, 'uploaded' => $uploaded, 'errors' => $errors]);
    exit;
}

// ── DELETE ──
if ($action === 'delete') {
    $path = isset($INPUT['path']) ? $INPUT['path'] : '';
    if (!$path || !isAllowedPath($path)) { http_response_code(403); echo json_encode(['error' => 'Hozzáférés megtagadva.']); exit; }
    $protectedFiles = ['_manifest.json', '.htaccess', 'README.md', 'readme.md'];
    if (in_array(basename($path), $protectedFiles)) { http_response_code(403); echo json_encode(['error' => basename($path) . ' — ez a rendszerfájl nem törölhető.']); exit; }
    $fullPath = $BASE . $path;
    if (is_dir($fullPath)) { http_response_code(403); echo json_encode(['error' => 'Mappa nem törölhető.']); exit; }
    if (!file_exists($fullPath)) { http_response_code(404); echo json_encode(['error' => 'A fájl nem található.']); exit; }
    if (unlink($fullPath)) {
        echo json_encode(['success' => true, 'message' => basename($path) . ' törölve.']);
    } else {
        http_response_code(500); echo json_encode(['error' => 'Nem sikerült törölni.']);
    }
    exit;
}

// ── RENAME ──
if ($action === 'rename') {
    $path = isset($INPUT['path']) ? $INPUT['path'] : '';
    $newName = isset($INPUT['newName']) ? trim($INPUT['newName']) : '';
    if (!$path || !isAllowedPath($path)) { http_response_code(403); echo json_encode(['error' => 'Hozzáférés megtagadva.']); exit; }
    if (!$newName) { http_response_code(400); echo json_encode(['error' => 'Adj meg egy új fájlnevet.']); exit; }
    $protectedFilesRename = ['_manifest.json', '.htaccess', 'README.md', 'readme.md'];
    if (in_array(basename($path), $protectedFilesRename)) { http_response_code(403); echo json_encode(['error' => basename($path) . ' — ez a rendszerfájl nem nevezhető át.']); exit; }
    $fullPath = $BASE . $path;
    if (!file_exists($fullPath)) { http_response_code(404); echo json_encode(['error' => 'A fájl nem található.']); exit; }
    $safeName = preg_replace('/[^a-zA-Z0-9áéíóöőúüűÁÉÍÓÖŐÚÜŰ._\-\s]/', '', $newName);
    $safeName = preg_replace('/\s+/', '-', trim($safeName));
    $newPath = dirname($fullPath) . '/' . $safeName;
    $newRelative = dirname($path) . '/' . $safeName;
    if (!isAllowedPath($newRelative)) { http_response_code(403); echo json_encode(['error' => 'Érvénytelen célnév.']); exit; }
    if (file_exists($newPath)) { http_response_code(409); echo json_encode(['error' => 'Már létezik ilyen nevű fájl.']); exit; }
    if (rename($fullPath, $newPath)) {
        echo json_encode(['success' => true, 'newName' => $safeName]);
    } else {
        http_response_code(500); echo json_encode(['error' => 'Átnevezés sikertelen.']);
    }
    exit;
}

// ── SCAN ──
if ($action === 'scan') {
    ob_start();
    include __DIR__ . '/scan.php';
    ob_end_clean();
    echo json_encode(['success' => true, 'message' => 'Manifestek frissítve.']);
    exit;
}

// ── BANNER LEKÉRÉS ──
if ($action === 'get_banner') {
    $bannerFile = $BASE . 'banner.txt';
    $content = file_exists($bannerFile) ? file_get_contents($bannerFile) : '';
    echo json_encode(['success' => true, 'content' => $content]);
    exit;
}

// ── BANNER MENTÉS ──
if ($action === 'save_banner') {
    $content = isset($INPUT['content']) ? $INPUT['content'] : '';
    $bannerFile = $BASE . 'banner.txt';
    if (file_put_contents($bannerFile, $content) !== false) {
        echo json_encode(['success' => true, 'message' => 'Banner mentve.']);
    } else {
        http_response_code(500); echo json_encode(['error' => 'Nem sikerült menteni a bannert.']);
    }
    exit;
}

// ── VEZETŐSÉG LEKÉRÉS ──
if ($action === 'get_vezetes') {
    $file = $BASE . '_MB_Vezetes/vezetes.json';
    if (!file_exists($file)) {
        echo json_encode(['success' => true, 'data' => []]);
    } else {
        $data = json_decode(file_get_contents($file), true) ?: [];
        echo json_encode(['success' => true, 'data' => $data]);
    }
    exit;
}

// ── VEZETŐSÉG MENTÉS ──
if ($action === 'save_vezetes') {
    $data = isset($INPUT['data']) ? $INPUT['data'] : [];
    $dir = $BASE . '_MB_Vezetes/';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $file = $dir . 'vezetes.json';
    if (file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)) !== false) {
        echo json_encode(['success' => true, 'message' => 'Vezetőség adatok mentve.']);
    } else {
        http_response_code(500); echo json_encode(['error' => 'Nem sikerült menteni.']);
    }
    exit;
}

// ── ELÉRHETŐSÉGEK LEKÉRÉS ──
if ($action === 'get_contact') {
    $file = $BASE . '_MB_Config/contact.json';
    if (!file_exists($file)) {
        echo json_encode(['success' => true, 'data' => [
            'phone' => '+36 56 520 710',
            'phone_raw' => '+3656520710',
            'email' => 'info@mbrt.hu',
            'address_hu' => '5000 Szolnok, Kőrösi út 43.',
            'address_en' => 'Kőrösi út 43., Szolnok 5000, Hungary'
        ]]);
    } else {
        $data = json_decode(file_get_contents($file), true) ?: [];
        echo json_encode(['success' => true, 'data' => $data]);
    }
    exit;
}

// ── ELÉRHETŐSÉGEK MENTÉS ──
if ($action === 'save_contact') {
    $data = isset($INPUT['data']) ? $INPUT['data'] : [];
    $required = ['phone','phone_raw','email','address_hu','address_en'];
    foreach ($required as $k) {
        if (empty($data[$k])) {
            http_response_code(400); echo json_encode(['error' => "Hiányzó mező: $k"]); exit;
        }
    }
    $dir = $BASE . '_MB_Config/';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $file = $dir . 'contact.json';
    if (file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)) !== false) {
        echo json_encode(['success' => true, 'message' => 'Elérhetőségek mentve.']);
    } else {
        http_response_code(500); echo json_encode(['error' => 'Nem sikerült menteni.']);
    }
    exit;
}

// ── KARBANTARTÁS LEKÉRÉS ──
if ($action === 'get_karbantartas') {
    $file = $BASE . '_MB_Config/karbantartas.json';
    if (!file_exists($file)) {
        echo json_encode(['success' => true, 'data' => [
            'contact_name_hu' => 'Danyi György',
            'contact_name_en' => 'György Danyi',
            'contact_title_hu' => 'Üzemeltetési vezető',
            'contact_title_en' => 'Facilities Manager',
            'contact_phone' => '+36 20 462 5334',
            'contact_phone_raw' => '+36204625334',
            'price_hu' => '100.000 Ft',
            'price_en' => 'HUF 100,000',
            'price_vat_hu' => '+ ÁFA / hó',
            'price_vat_en' => '+ VAT / month',
            'price_description_hu' => '16 munkaóra villanyszerelési, vízvezeték- és fűtésszerelési karbantartási feladat hívható le.',
            'price_description_en' => '16 working hours of plumbing, electrical and heating maintenance tasks.',
            'hourly_rate_hu' => '8.000 Ft + ÁFA / fő / óra',
            'hourly_rate_en' => 'HUF 8,000 + VAT / person / hour'
        ]]);
    } else {
        $data = json_decode(file_get_contents($file), true) ?: [];
        echo json_encode(['success' => true, 'data' => $data]);
    }
    exit;
}

// ── KARBANTARTÁS MENTÉS ──
if ($action === 'save_karbantartas') {
    $data = isset($INPUT['data']) ? $INPUT['data'] : [];
    if (empty($data['contact_phone_raw']) || empty($data['price_hu'])) {
        http_response_code(400); echo json_encode(['error' => 'Kötelező mezők hiányoznak.']); exit;
    }
    $dir = $BASE . '_MB_Config/';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $file = $dir . 'karbantartas.json';
    if (file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)) !== false) {
        echo json_encode(['success' => true, 'message' => 'Karbantartás adatok mentve.']);
    } else {
        http_response_code(500); echo json_encode(['error' => 'Nem sikerült menteni.']);
    }
    exit;
}


http_response_code(400);
echo json_encode(['error' => 'Ismeretlen művelet.']);
?>
