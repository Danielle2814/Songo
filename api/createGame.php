<?php
header('Content-Type: application/json');
$id = bin2hex(random_bytes(3)); // code à 6 caractères
$game = [
    'id' => $id,
    'board' => array_fill(0, 14, 5),
    'scores' => ['sud' => 0, 'nord' => 0],
    'turn' => 'sud',
    'players' => ['sud' => true, 'nord' => null],
    'winner' => null
];
file_put_contents("games/$id.json", json_encode($game));
echo json_encode(['id' => $id]);
?>