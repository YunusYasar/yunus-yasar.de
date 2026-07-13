<?php
// Kontaktformular-Endpoint für yunus-yasar.de (All-Inkl)
// Wichtig: From darf NICHT der Empfänger sein -> noreply@yunus-yasar.de

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) { $data = $_POST; }

$name    = trim($data['name'] ?? '');
$email   = trim($data['email'] ?? '');
$message = trim($data['message'] ?? '');
$website = trim($data['website'] ?? ''); // Honeypot — muss leer bleiben

if ($website !== '') { // Bot
    echo json_encode(['ok' => true]);
    exit;
}

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

if (mb_strlen($name) > 200 || mb_strlen($email) > 200 || mb_strlen($message) > 5000) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'length']);
    exit;
}

$to      = 'kontakt@yunus-yasar.de';
$subject = '=?UTF-8?B?' . base64_encode('Neue Anfrage über yunus-yasar.de von ' . $name) . '?=';

$body  = "Neue Kontaktanfrage über yunus-yasar.de\n";
$body .= "----------------------------------------\n";
$body .= "Name:    {$name}\n";
$body .= "E-Mail:  {$email}\n";
$body .= "Zeit:    " . date('d.m.Y H:i:s') . "\n";
$body .= "----------------------------------------\n\n";
$body .= $message . "\n";

$headers  = "From: Website <noreply@yunus-yasar.de>\r\n";
$headers .= "Reply-To: " . str_replace(["\r", "\n"], '', $name) . " <{$email}>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";

$sent = @mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail']);
}
