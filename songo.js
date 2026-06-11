// =========================================
// SONGO MULTI-JOUEURS (AJAX + PHP)
// =========================================

let gameId = null;
let player = null;        // "sud" ou "nord"
let refreshInterval = null;

const nordDiv = document.getElementById("nord");
const sudDiv = document.getElementById("sud");
const messageDiv = document.getElementById("message");
const scoreSudSpan = document.getElementById("scoreSud");
const scoreNordSpan = document.getElementById("scoreNord");

// Création des scores (comme absents du HTML)
if (!scoreSudSpan || !scoreNordSpan) {
    const scoreDiv = document.createElement("div");
    scoreDiv.innerHTML = `
        <h3>Scores</h3>
        <p>Sud : <span id="scoreSud">0</span></p>
        <p>Nord : <span id="scoreNord">0</span></p>
    `;
    document.getElementById("plateau").appendChild(scoreDiv);
}

// Ajout des boutons "Créer" / "Rejoindre"
const btnCreer = document.createElement("button");
btnCreer.textContent = " Créer une partie";
btnCreer.id = "creerPartieBtn";
btnCreer.addEventListener("click", creerPartie);
btnCreer.style.backgroundColor = "#384614"; // vert
btnCreer.style.color = "white";
btnCreer.style.padding = "10px 20px";
btnCreer.style.borderRadius = "10px";


const btnRejoindre = document.createElement("button");
btnRejoindre.textContent = " Rejoindre une partie";
btnRejoindre.id = "rejoindrePartieBtn";
btnRejoindre.addEventListener("click", rejoindrePartie);
btnRejoindre.style.backgroundColor = "#5A2209"; // rouge
btnRejoindre.style.color = "white";
btnRejoindre.style.padding = "10px 20px";
btnRejoindre.style.marginTop = "10px";
btnRejoindre.style.borderRadius = "10px";

const btnNouvelle = document.getElementById("nouvellePartieBtn");
if (btnNouvelle) btnNouvelle.remove(); // supprime l'ancien bouton
document.getElementById("plateau").appendChild(btnCreer);
document.getElementById("plateau").appendChild(btnRejoindre);

function creerPartie() {
    fetch("api/createGame.php")
        .then(r => r.json())
        .then(data => {
            gameId = data.id;
            player = "sud";
            alert(" Partie créée ! Code = " + gameId);
            if (refreshInterval) clearInterval(refreshInterval);
            refreshInterval = setInterval(rafraichir, 1500);
            rafraichir();
        })
        .catch(err => alert("Erreur : " + err));
}

function rejoindrePartie() {
    let id = prompt(" Entrez le code de la partie :");
    if (!id) return;
    fetch("api/joinGame.php?id=" + id)
        .then(r => r.json())
        .then(data => {
            if (data.error) { alert(data.error); return; }
            gameId = id;
            player = "nord";
            alert(" Vous avez rejoint la partie !");
            if (refreshInterval) clearInterval(refreshInterval);
            refreshInterval = setInterval(rafraichir, 1500);
            rafraichir();
        })
        .catch(err => alert("Erreur : " + err));
}

function rafraichir() {
    if (!gameId) return;
    fetch("api/getGame.php?id=" + gameId)
        .then(r => r.json())
        .then(data => {
            if (data.error) return;
            afficherPlateau(data.board, data.scores, data.turn, data.winner);
        });
}

function afficherPlateau(board, scores, turn, winner) {
    // Mise à jour des scores
    const scoreSudElem = document.getElementById("scoreSud");
    const scoreNordElem = document.getElementById("scoreNord");
    if (scoreSudElem) scoreSudElem.textContent = scores.sud;
    if (scoreNordElem) scoreNordElem.textContent = scores.nord;

    // Message d'état
    if (winner) {
        messageDiv.textContent = ` VICTOIRE du joueur ${winner.toUpperCase()} ! `;
        if (refreshInterval) clearInterval(refreshInterval);
        return;
    } else {
        messageDiv.textContent = `Tour du joueur : ${turn.toUpperCase()}`;
    }

    // Reconstruction du plateau
    nordDiv.innerHTML = "";
    sudDiv.innerHTML = "";

    // Nord (cases 13 à 7)
    for (let i = 13; i >= 7; i--) {
        const btn = document.createElement("button");
        btn.classList.add("case");
        btn.textContent = board[i];
        btn.dataset.index = i;
        btn.onclick = () => jouerCoup(i);
        // Désactiver si ce n'est pas notre tour ou si la partie est finie
        if (turn !== player || winner) btn.disabled = true;
        nordDiv.appendChild(btn);
    }

    // Sud (cases 0 à 6)
    for (let i = 0; i <= 6; i++) {
        const btn = document.createElement("button");
        btn.classList.add("case");
        btn.textContent = board[i];
        btn.dataset.index = i;
        btn.onclick = () => jouerCoup(i);
        if (turn !== player || winner) btn.disabled = true;
        sudDiv.appendChild(btn);
    }
}

function jouerCoup(pit) {
    if (!gameId || !player) return;
    fetch("api/playMove.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: gameId, pit: pit, player: player })
    })
    .then(r => r.json())
    .then(res => {
        if (res.error) alert(res.error);
        else rafraichir(); // rafraîchissement immédiat
    });
}
