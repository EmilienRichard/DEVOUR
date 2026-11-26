// ====== Données : les lieux du jeu ======
const lieux = [
  { nom: "La Ferme", texte: "Là où tout commence. Une vieille ferme isolée, des chèvres à rassembler et une présence qui vous observe.", detail: "Allumez les feux rituels avant que le démon ne vous retrouve." },
  { nom: "L'Asile", texte: "Couloirs sombres, lumières qui grésillent. Un lieu qui n'a jamais vraiment été vidé.", detail: "Trouvez les clés et ne restez jamais seul trop longtemps." },
  { nom: "L'Auberge", texte: "Une auberge où les murs semblent respirer. Chaque porte cache quelque chose.", detail: "Fouillez les pièces, mais écoutez les bruits dans les étages." },
  { nom: "La Ville", texte: "Des rues vides, des maisons fermées. La secte a laissé des traces partout.", detail: "Restez groupés, la nuit tombe vite ici." },
  { nom: "L'Abattoir", texte: "Un lieu froid et rouillé où l'odeur du sang ne part jamais.", detail: "Gardez votre sang-froid, le démon n'est jamais loin." },
  { nom: "Le Carnaval", texte: "Une fête foraine abandonnée, avec ses manèges et sa musique qui résonne dans le noir.", detail: "Les lumières attirent... mais pas que les joueurs." }
];

// ====== Sélection des éléments ======
const hero = document.querySelector(".hero");
const boutonLampe = document.querySelector(".btn-lampe");
const roster = document.querySelector(".roster");
const squad = document.querySelector(".squad");
const compteur = document.querySelector(".compteur");

// ====== 1. Lampe torche dans le hero ======
hero.addEventListener("mousemove", function (event) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  event.currentTarget.style.setProperty("--x", x + "px");
  event.currentTarget.style.setProperty("--y", y + "px");
});

// Le bouton allume / éteint la lumière
boutonLampe.addEventListener("click", function (event) {
  const heroParent = event.currentTarget.closest(".hero");
  heroParent.classList.toggle("eclaire");

  if (heroParent.classList.contains("eclaire")) {
    event.currentTarget.textContent = "Éteindre la lumière";
  } else {
    event.currentTarget.textContent = "Allumer la lumière";
  }
});

// ====== 2. Fenêtre modale ======
function ouvrirModale(lieu) {
  const modale = document.createElement("div");
  modale.classList.add("modal");

  const boite = document.createElement("div");
  boite.classList.add("modal-boite");

  const titre = document.createElement("h2");
  titre.textContent = lieu.nom;

  const texte = document.createElement("p");
  texte.textContent = lieu.detail;

  const fermer = document.createElement("button");
  fermer.textContent = "Fermer";

  // On ferme avec une animation, puis on supprime du DOM
  fermer.addEventListener("click", function (event) {
    const modaleParente = event.currentTarget.closest(".modal");
    modaleParente.classList.add("fermeture");

    modaleParente.addEventListener("animationend", function (e) {
      e.currentTarget.remove();
    });
  });

  boite.append(titre, texte, fermer);
  modale.append(boite);
  document.body.append(modale);
}

// ====== 3. Création des cartes ======
lieux.forEach(function (lieu) {
  const carte = document.createElement("article");
  carte.classList.add("card");

  const titre = document.createElement("h3");
  titre.textContent = lieu.nom;

  const texte = document.createElement("p");
  texte.textContent = lieu.texte;

  const boutonInfo = document.createElement("button");
  boutonInfo.textContent = "Conseil";

  const boutonChoix = document.createElement("button");
  boutonChoix.textContent = "Ajouter à ma liste";

  carte.append(titre, texte, boutonInfo, boutonChoix);

  // Halo qui suit la souris dans la carte
  carte.addEventListener("mousemove", function (event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty("--mx", x + "px");
    event.currentTarget.style.setProperty("--my", y + "px");
  });

  // Ouvre la modale
  boutonInfo.addEventListener("click", function () {
    ouvrirModale(lieu);
  });

  // Déplace la carte entre la liste et ma sélection (sans la dupliquer)
  boutonChoix.addEventListener("click", function (event) {
    const carteParente = event.currentTarget.closest(".card");

    carteParente.classList.toggle("choisie");

    if (carteParente.classList.contains("choisie")) {
      squad.append(carteParente);
      event.currentTarget.textContent = "Retirer de ma liste";
    } else {
      roster.prepend(carteParente);
      event.currentTarget.textContent = "Ajouter à ma liste";
    }

    compteur.textContent = squad.querySelectorAll(".card").length;
  });

  roster.append(carte);
});
