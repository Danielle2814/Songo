<h1>Devoir — SongoDistant : mode d'emploi</h1>

<p>Ce document décrit le <strong>devoir</strong> lié au projet <em>SongoDistant</em> et explique comment exécuter et jouer au jeu en local avec un serveur XAMPP installé sur Linux.</p>

<h2>À propos du devoir</h2>
<p>Objectif : déployer l'application web localement, comprendre les endpoints fournis et tester les scénarios de création/reprise de partie. Le rendu attendu doit montrer que vous savez :</p>

<ul>
  <li>installer et démarrer XAMPP sous Linux,</li>
  <li>déployer le projet dans le répertoire web,</li>
  <li>interagir avec les endpoints PHP pour créer, rejoindre et jouer des parties,</li>
</ul>

<h2>Il vous faut:</h2>
<ul>
  <li>Un système Linux avec droits sudo.</li>
  <li>XAMPP pour Linux (package LAMPP) — <a href="https://www.apachefriends.org/fr/index.html">https://www.apachefriends.org/fr/index.html</a>.</li>
</ul>

<h2>Installer et démarrer XAMPP (Linux)</h2>
<p>Téléchargez XAMPP pour Linux et suivez les instructions d'installation. Commandes courantes :</p>
<pre><code>sudo tar xvfz xampp-linux-x64-*.tar.gz -C /opt
sudo /opt/lampp/lampp start</code></pre>

<p>Pour arrêter le serveur :</p>
<pre><code>sudo /opt/lampp/lampp stop</code></pre>

<h2>Déployer le projet</h2>
<p>Copiez le contenu du projet dans le dossier <code>htdocs</code> de XAMPP :</p>
<pre><code>sudo cp -r /chemin/vers/SongoDistant /opt/lampp/htdocs/SongoDistant
</code></pre>

<p>Vérifiez la structure ci-présente dans le code :</p>
<ul>
  <li><code>index.html</code></li>
  <li><code>songo.css</code>, <code>songo.js</code></li>
  <li><code>api/</code> — <code>createGame.php</code>, <code>getGame.php</code>, <code>joinGame.php</code>, <code>playMove.php</code></li>
  <li><code>games/</code></li>
</ul>

<h2>Permissions (Linux)</h2>
<p>Si l'application écrit dans le dossier <code>games/</code>, donnez les permissions appropriées :</p>
<pre><code>cd /opt/lampp/htdocs/SongoDistant
sudo chown -R www-data:www-data games   &lt;-- remplacez www-data par l'utilisateur Apache local
sudo chmod -R 775 games</code></pre>

<h2>Accéder à l'application</h2>
<p>Après avoir démarré XAMPP, ouvrez votre navigateur :</p>
<pre><code>http://localhost/SongoDistant/index.html</code></pre>

<h2>Comment jouer</h2>
<ol>
  <li>Ouvrez la page d'accueil.</li>
  <li>Cliquez sur <em>Créer une partie</em> (le bouton déclenche un appel vers <code>api/createGame.php</code>).</li>
  <li>Notez l'identifiant de la partie affiché (ou copiez-le depuis la réponse API).</li>
  <li>Un autre joueur peut rejoindre via <em>Rejoindre</em> (appel à <code>api/joinGame.php</code>).</li>
  <li>Jouez les coups depuis l'interface — l'app enverra les actions à <code>api/playMove.php</code> et récupérera l'état via <code>api/getGame.php</code>.</li>
</ol>

<h2>Endpoints API</h2>
<ul>
  <li><a href="api/createGame.php">api/createGame.php</a> — créer une partie</li>
  <li><a href="api/getGame.php">api/getGame.php</a> — obtenir l'état d'une partie</li>
  <li><a href="api/joinGame.php">api/joinGame.php</a> — rejoindre une partie</li>
  <li><a href="api/playMove.php">api/playMove.php</a> — jouer un coup</li>
</ul>

<h2>Dépannage courant</h2>
<ul>
  <li>Erreur 500 : consultez les logs XAMPP <code>/opt/lampp/logs/error_log</code> et activez l'affichage des erreurs pour le développement.</li>
  <li>404 : vérifiez que le dossier <code>SongoDistant</code> est bien dans <code>/opt/lampp/htdocs</code> et que l'URL est correcte.</li>
  <li>Problèmes d'écriture : corrigez les permissions du dossier <code>games/</code> (voir plus haut).</li>
</ul>


<h2>Remarques de sécurité</h2>
<p>Ce projet est destiné au développement et à un usage pédagogique, ouvert à toutes modifications, collaborations.</p>


