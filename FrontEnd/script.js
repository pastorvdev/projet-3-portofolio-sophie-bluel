/* ============================================================
   SCRIPT - Galerie des travaux et filtres par catégorie
   Gère l'affichage des travaux, les filtres, et le mode édition
   ============================================================ */


// ---------------------------------------------------------------
// SÉLECTION DES ÉLÉMENTS DU DOM
// ---------------------------------------------------------------

const galerie = document.querySelector(".galerie");


// ---------------------------------------------------------------
// RÉCUPÉRATION DES DONNÉES DEPUIS L'API
// ---------------------------------------------------------------

const API_URL = "http://localhost:5678/api";

async function fetchAPI(endpoint) {
  const response = await fetch(`${API_URL}/${endpoint}`);
  return response.json();
}

const recupererTravaux = () => fetchAPI("works");
const recupererCategories = () => fetchAPI("categories");



// ---------------------------------------------------------------
// AFFICHAGE DE LA GALERIE
// ---------------------------------------------------------------

function creerFigure(travail) {
  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = travail.imageUrl;
  img.alt = travail.title;
  const figcaption = document.createElement("figcaption");
  figcaption.textContent = travail.title;
  figure.appendChild(img);
  figure.appendChild(figcaption);
  return figure;
}

function afficherTravaux(travaux) {
  galerie.innerHTML = "";
  travaux.forEach(travail => galerie.appendChild(creerFigure(travail)));
}


// ---------------------------------------------------------------
// FILTRES PAR CATÉGORIE
// ---------------------------------------------------------------

const conteneurFiltres = document.querySelector(".filtres");

/**
 * Génère et affiche les boutons de filtres par catégorie.
 * Inclut un bouton "Tous" qui réinitialise le filtre.
 * @param {Array} categories - Tableau des catégories disponibles
 * @param {Array} travaux - Tableau complet des travaux (pour le filtre "Tous")
 */
function afficherFiltres(categories, travaux) {

  const btnTous = document.createElement("button");
  btnTous.textContent = "Tous";
  btnTous.classList.add("btn-filtre", "active");
  btnTous.addEventListener("click", function() {
    retirerActif();
    btnTous.classList.add("active");
    afficherTravaux(travaux);
  });
  conteneurFiltres.appendChild(btnTous);

  categories.forEach(function(categorie) {
    const bouton = document.createElement("button");
    bouton.textContent = categorie.name;
    bouton.classList.add("btn-filtre");
    bouton.addEventListener("click", function() {
      retirerActif();
      bouton.classList.add("active");
      const travauxFiltres = travaux.filter(function(travail) {
        return travail.categoryId === categorie.id;
      });
      afficherTravaux(travauxFiltres);
    });
    conteneurFiltres.appendChild(bouton);
  });
}

function retirerActif() {
  const tousBoutons = document.querySelectorAll(".btn-filtre");
  tousBoutons.forEach(function(bouton) {
    bouton.classList.remove("active");
  });
}


// ---------------------------------------------------------------
// INITIALISATION DE LA PAGE
// ---------------------------------------------------------------

/**
 * Point d'entrée : récupère les données et initialise la galerie et les filtres.
 */
async function initialiser() {
  const travaux = await recupererTravaux();
  afficherTravaux(travaux);
  const categories = await recupererCategories();
  afficherFiltres(categories, travaux);
}

initialiser();


// ---------------------------------------------------------------
// MODE ÉDITION (ADMIN)
// ---------------------------------------------------------------

const btnConnexion = document.querySelector("#btn-connexion");
const bandeauEdition = document.querySelector("#bandeau-edition");
const filtres = document.querySelector("#filtres");

const token = sessionStorage.getItem("token");

if (token) {
    bandeauEdition.style.display = "block";

    filtres.style.display = "none";

    btnConnexion.textContent = "logout";

    const btnModifier = document.querySelector("#btn-modifier");
    btnModifier.style.display = "block";

    btnConnexion.addEventListener("click", function() {
        sessionStorage.removeItem("token");
        window.location.href = "index.html";
    });
}
