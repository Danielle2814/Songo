<?php
header('Content-Type: application/json');
$id = $_GET['id'] ?? '';
if (!$id) die(json_encode(['error' => 'Code manquant']));
$path = "games/$id.json";
if (!file_exists($path)) die(json_encode(['error' => 'Partie introuvable']));
$game = json_decode(file_get_contents($path), true);
echo json_encode([
    'board' => $game['board'],
    'scores' => $game['scores'],
    'turn' => $game['turn'],
    'winner' => $game['winner']
]);
?>