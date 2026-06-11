<?php
header('Content-Type: application/json');
$input = json_decode(file_get_contents('php://input'), true);
$id = $input['id'] ?? '';
$pit = $input['pit'] ?? null;
$player = $input['player'] ?? '';
if (!$id || $pit === null || !$player) die(json_encode(['error' => 'Données invalides']));
$path = "games/$id.json";
if (!file_exists($path)) die(json_encode(['error' => 'Partie introuvable']));
$game = json_decode(file_get_contents($path), true);
if ($game['winner']) die(json_encode(['error' => 'Partie terminée']));
if ($game['turn'] !== $player) die(json_encode(['error' => 'Ce n’est pas votre tour']));
if ($player === 'sud' && ($pit < 0 || $pit > 6)) die(json_encode(['error' => 'Choisissez une case de votre camp (Sud)']));
if ($player === 'nord' && ($pit < 7 || $pit > 13)) die(json_encode(['error' => 'Choisissez une case de votre camp (Nord)']));
if ($game['board'][$pit] == 0) die(json_encode(['error' => 'Case vide']));

// ---------- SEMAILLE ----------
$graines = $game['board'][$pit];
$game['board'][$pit] = 0;
$pos = $pit;
while ($graines > 0) {
    $pos = ($pos + 1) % 14;
    if ($pos == $pit) continue;
    $game['board'][$pos]++;
    $graines--;
}
// ---------- CAPTURE ----------
$premiereAdverse = ($player === 'sud') ? 7 : 6;
if (($player === 'sud' && $pos >= 7) || ($player === 'nord' && $pos <= 6)) {
    if ($pos != $premiereAdverse) {
        $captures = [];
        $p = $pos;
        while (true) {
            $g = $game['board'][$p];
            if ($g == 2 || $g == 3 || $g == 4) {
                $captures[] = $p;
                if ($player === 'sud') {
                    $p--;
                    if ($p < 7) break;
                } else {
                    $p++;
                    if ($p > 6) break;
                }
            } else break;
        }
        if (!empty($captures)) {
            $totalCapture = 0;
            foreach ($captures as $c) $totalCapture += $game['board'][$c];
            // Vérification de la "famine"
            $resteAdverse = 0;
            if ($player === 'sud') {
                for ($i = 7; $i < 14; $i++) if (!in_array($i, $captures)) $resteAdverse += $game['board'][$i];
            } else {
                for ($i = 0; $i < 7; $i++) if (!in_array($i, $captures)) $resteAdverse += $game['board'][$i];
            }
            if ($resteAdverse > 0) {
                foreach ($captures as $c) $game['board'][$c] = 0;
                $game['scores'][$player] += $totalCapture;
            }
        }
    }
}
// ---------- VICTOIRE ----------
if ($game['scores']['sud'] >= 40) $game['winner'] = 'sud';
elseif ($game['scores']['nord'] >= 40) $game['winner'] = 'nord';
// ---------- CHANGEMENT DE TOUR ----------
if (!$game['winner']) {
    $game['turn'] = ($player === 'sud') ? 'nord' : 'sud';
}
file_put_contents($path, json_encode($game));
echo json_encode(['status' => 'ok']);
?>