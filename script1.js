

// === Module A : Profil ===
let profil = { // Création d'un objet "profil" contenant les informations de base
  prenom: localStorage.getItem("prenom") || "Étudiant", // Récupère le prénom sauvegardé, sinon utilise "Étudiant"
  filiere: "Informatique", // Champ fixe : filière
  ville: "Yaoundé", // Champ fixe : ville
  phrase: "Bienvenue sur mon tableau de bord !" // Message d'accueil
};

function afficherProfil() { // Fonction pour afficher le profil
  document.getElementById("profil-card").textContent =
    `${profil.prenom} - ${profil.filiere} - ${profil.ville} | ${profil.phrase}`; // Affiche les infos formatées
}
afficherProfil(); // Appel initial pour afficher le profil dès le chargement

document.getElementById("update-name").addEventListener("click", () => { // Événement clic sur "Modifier mon profil"
  let newName = document.getElementById("new-name").value; // Récupère la valeur saisie
  if (newName) { // Vérifie que ce n'est pas vide
    profil.prenom = newName; // Met à jour l'objet profil
    localStorage.setItem("prenom", newName); // Sauvegarde le prénom dans le stockage local
    afficherProfil(); // Réaffiche le profil mis à jour
  }
});

// === Module B : Liste de tâches ===
let tasks = JSON.parse(localStorage.getItem("tasks")) || []; // Récupère les tâches sauvegardées ou initialise une liste vide

function renderTasks() { // Fonction pour afficher les tâches
  let list = document.getElementById("task-list"); // Sélectionne la liste HTML
  list.innerHTML = ""; // Vide la liste avant de la reconstruire
  tasks.forEach((task, index) => { // Parcourt chaque tâche
    let li = document.createElement("li"); // Crée un élément <li>
    li.textContent = task.text; // Ajoute le texte de la tâche
    if (task.done) li.classList.add("completed"); // Si la tâche est terminée, ajoute une classe CSS

    li.addEventListener("click", () => { // Événement clic sur la tâche
      task.done = !task.done; // Inverse l'état terminé/non terminé
      saveTasks(); // Sauvegarde les tâches
      renderTasks(); // Réaffiche la liste
    });

    let delBtn = document.createElement("button"); // Crée un bouton de suppression
    delBtn.textContent = "❌"; // Icône de suppression
    delBtn.addEventListener("click", () => { // Événement clic sur le bouton
      tasks.splice(index, 1); // Supprime la tâche correspondante
      saveTasks(); // Sauvegarde la nouvelle liste
      renderTasks(); // Réaffiche la liste
    });

    li.appendChild(delBtn); // Ajoute le bouton de suppression à la tâche
    list.appendChild(li); // Ajoute la tâche à la liste
  });
  document.getElementById("remaining-count").textContent =
    tasks.filter(t => !t.done).length; // Met à jour le compteur des tâches restantes
}

function saveTasks() { // Fonction pour sauvegarder les tâches
  localStorage.setItem("tasks", JSON.stringify(tasks)); // Stocke la liste en JSON
}

document.getElementById("add-task").addEventListener("click", () => { // Événement clic sur "Ajouter"
  let input = document.getElementById("task-input"); // Récupère le champ de saisie
  if (input.value) { // Vérifie qu'il n'est pas vide
    tasks.push({ text: input.value, done: false }); // Ajoute une nouvelle tâche non terminée
    input.value = ""; // Vide le champ
    saveTasks(); // Sauvegarde la liste
    renderTasks(); // Réaffiche la liste
  }
});
renderTasks(); // Affiche les tâches au chargement

// === Module C : Quiz ===
let questions = [ // Tableau de questions avec options et réponses correctes
  { q: "quel leader Africain, premier president du Ghana , a ecrit AFrica Must Unite  ?", options: ["Julius Nyerere", "KWame Nkrumah", "patrice Lumumba", "jomo kenyatta"], answer: 1},
  { q: "Quel president du burkina faso best celebre pour ses idees sur lautosuffisance africaine et la lutte contre l'imperialisme ?", options: ["Thomas sankara", "blaise compaore", "felix boigny", "leopold sedar senghoir"], answer: 0 },
  { q: "Quel ancien president sud-Africain a ecrit L'autobiographie LONG WALK TO FREEDOM?", options: ["Desmond Tutu", "steve biko", "Nelson Mandela", "ciril Ramaphosa"], answer: 2 },
  { q: "quel empereur du mali est considere comme lun des hommes les plus riches de l'histoire ?", options: ["soundiata keita", "askia mohamed", "Mansa Moussa", "samory toure"], answer: 2},
  { q: "Quel historien et scientifique senegalais a ecrit Nation negres et culture ?", options: ["theophile Obenga", "Ahmadou ba", "joseph ki-Zerbo", "Cheik anta diop"], answer: 3 }
];
let current = 0, score = 0; // Variables pour suivre la question actuelle et le score

function showQuestion() { // Fonction pour afficher une question
  let container = document.getElementById("quiz-container"); // Sélectionne la zone du quiz
  container.innerHTML = ""; // Vide le contenu
  if (current < questions.length) { // Vérifie s'il reste des questions
    let q = questions[current]; // Récupère la question actuelle
    let p = document.createElement("p"); // Crée un paragraphe
    p.textContent = q.q; // Ajoute le texte de la question
    container.appendChild(p); // Ajoute au conteneur
    q.options.forEach((opt, i) => { // Parcourt les options
      let btn = document.createElement("button"); // Crée un bouton pour chaque option
      btn.textContent = opt; // Texte du bouton
      btn.addEventListener("click", () => { // Événement clic sur une option
        if (i === q.answer) score++; // Si c'est la bonne réponse, incrémente le score
        current++; // Passe à la question suivante
        showQuestion(); // Réaffiche
      });
      container.appendChild(btn); // Ajoute le bouton au conteneur
    });
  } else { // Si toutes les questions sont terminées
    container.textContent = `Score final : ${score}/${questions.length}`; // Affiche le score final
    document.getElementById("restart-quiz").style.display = "block"; // Affiche le bouton "Recommencer"
  }
}
showQuestion(); // Affiche la première question

document.getElementById("restart-quiz").addEventListener("click", () => { // Événement clic sur "Recommencer"
  current = 0; score = 0; // Réinitialise les variables
  document.getElementById("restart-quiz").style.display = "none"; // Cache le bouton
  showQuestion(); // Relance le quiz
});

// === Module D : Chronomètre ===
let timer, seconds = 0; // Variables pour le chronomètre
function updateTimer() { // Fonction pour mettre à jour l'affichage du temps
  let m = String(Math.floor(seconds / 60)).padStart(2, "0"); // Minutes formatées sur 2 chiffres
  let s = String(seconds % 60).padStart(2, "0"); // Secondes formatées sur 2 chiffres
  document.getElementById("timer").textContent = `${m}:${s}`; // Affiche le temps
}

document.getElementById("start").addEventListener("click", () => { // Événement clic sur "Démarrer"
  if (!timer) timer = setInterval(() => { seconds++; updateTimer(); }, 1000); // Lance le chrono si pas déjà actif
});
document.getElementById("pause").addEventListener("click", () => { // Événement clic sur "Pause"
  clearInterval(timer); timer = null; // Arrête le chrono
});
document.getElementById("reset").addEventListener("click", () => { // Événement clic sur "Réinitialiser"
  seconds = 0; updateTimer(); clearInterval(timer); timer = null; // Remet à zéro et arrête le chrono
});
document.getElementById("mark").addEventListener("click", () => { // Événement clic sur "Marquer"
  let history = document.getElementById("history"); // Sélectionne la liste d'historique
  let li = document.createElement("li"); // Crée un élément <li>
  li.textContent = document.getElementById("timer").textContent; // Ajoute le temps actuel
  history.appendChild(li); // Ajoute à la liste
  if (history.children.length > 5) history.removeChild(history.firstChild); // Supprime le plus ancien si plus de 5 marques
});

// === Module E : Thème sombre ===
document.getElementById("toggle-theme").addEventListener("click", () => { // Événement clic sur le bouton thème
  document.body.classList.toggle("dark"); // Ajoute ou enlève la classe "dark"
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light"); // Sauvegarde le thème choisi
});
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

