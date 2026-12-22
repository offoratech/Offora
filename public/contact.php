<?php
// Receives the contact form and emails it to the founders. Runs on Hostinger.
declare(strict_types=1);

const TO = 'ceo@offoratech.com';
const CC = 'cto@offoratech.com';
const FROM = 'ceo@offoratech.com'; // must be a real mailbox on this domain
const MAX_PER_HOUR = 40;           // whole site, to stop spam floods

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** One trimmed line, control characters removed so nothing can add mail headers. */
function line(string $key, int $max): string
{
    $v = $_POST[$key] ?? '';
    if (!is_string($v) || !mb_check_encoding($v, 'UTF-8')) return '';
    return mb_substr(trim(preg_replace('/[\p{Cc}\p{Zl}\p{Zp}]+/u', ' ', $v) ?? ''), 0, $max);
}

/** Counts messages in the last hour; false once the limit is reached. */
function underLimit(): bool
{
    $f = @fopen(sys_get_temp_dir() . '/offora-contact-' . md5(__DIR__) . '.json', 'c+');
    if (!$f) return true;
    flock($f, LOCK_EX);
    $now = time();
    $times = json_decode(stream_get_contents($f) ?: '[]', true);
    $times = array_values(array_filter(is_array($times) ? $times : [], fn($t) => is_int($t) && $t > $now - 3600));
    $ok = count($times) < MAX_PER_HOUR;
    if ($ok) $times[] = $now;
    ftruncate($f, 0);
    rewind($f);
    fwrite($f, json_encode($times));
    fclose($f);
    return $ok;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false]);
}

// Only accept posts made from this site's own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST) . (($p = parse_url($origin, PHP_URL_PORT)) ? ":$p" : '');
    if (strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) respond(403, ['ok' => false]);
}

// Hidden field that people never see; bots fill it in. Pretend it worked.
if (line('website', 200) !== '') respond(200, ['ok' => true]);

$name = line('name', 100);
$email = line('email', 200);
$message = $_POST['message'] ?? '';
$message = is_string($message) && mb_check_encoding($message, 'UTF-8') ? mb_substr(trim($message), 0, 5000) : '';

$errors = [];
if ($name === '') $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if ($message === '') $errors[] = 'message';
if ($errors) respond(422, ['ok' => false, 'fields' => $errors]);

if (!underLimit()) respond(429, ['ok' => false]);

$rows = [
    'Name' => $name,
    'Email' => $email,
    'Phone' => line('phone', 40),
    'Company' => line('company', 150),
    'Interested in' => line('interest', 60),
    'Budget' => line('budget', 60),
];
$body = "New enquiry from the offoratech.com contact form\n\n";
foreach ($rows as $label => $value) $body .= "$label: " . ($value === '' ? '-' : $value) . "\n";
$body .= "\nProject details:\n$message\n\n--\nReply to this email to answer $name directly.\n";

$headers = [
    'From' => 'Offora Tech Website <' . FROM . '>',
    'Cc' => CC,
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
$subject = mb_encode_mimeheader("New enquiry from $name", 'UTF-8', 'B', "\r\n");

$sent = @mail(TO, $subject, chunk_split(base64_encode($body)), $headers, '-f' . FROM);
respond($sent ? 200 : 500, ['ok' => $sent]);
