<?php
header('Content-Type: application/json');
$id = $_GET['id'] ?? '';
if (!$id) die(json_encode(['error' => 'Code manquant']));
$path = "games/$id.json";
if (!file_exists($path)) die(json_encode(['error' => 'Partie inexistante']));
$game = json_decode(file_get_contents($path), true);
if ($game['players']['nord'] !== null) die(json_encode(['error' => 'Partie déjà complète']));
$game['players']['nord'] = true;
file_put_contents($path, json_encode($game));
echo json_encode(['status' => 'ok']);
?>