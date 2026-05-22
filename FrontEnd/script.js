/* ============================================================
   SCRIPT - Galerie des travaux et filtres par catégorie
   Gère l'affichage des travaux, les filtres, et le mode édition
   ============================================================ */


// ---------------------------------------------------------------
// SÉLECTION DES ÉLÉMENTS DU DOM
// ---------------------------------------------------------------

// Conteneur de la galerie des travaux
const gallery = document.querySelector(".gallery");


// ---------------------------------------------------------------
// RÉCUPÉRATION DES DONNÉES DEPUIS L'API
// ---------------------------------------------------------------

/**
 * Récupère la liste de tous les travaux depuis l'API.
 * @returns {Promise<Array>} Tableau des travaux au format JSON
 */
async function fetchWorks() {
  const response = await fetch("http://localhost:5678/api/works");
  const works = await response.json();
  return works;
}

/**
 * Récupère la liste de toutes les catégories depuis l'API.
 * @returns {Promise<Array>} Tableau des catégories au format JSON
 */
async function fetchCategories() {
  const response = await fetch("http://localhost:5678/api/categories");
  const categories = await response.json();
  return categories;
}


// ---------------------------------------------------------------
// AFFICHAGE DE LA GALERIE
// ---------------------------------------------------------------

/**
 * Vide et reconstruit la galerie avec les travaux fournis.
 * @param {Array} works - Tableau des travaux à afficher
 */
function displayWorks(works) {
  // Réinitialise la galerie avant de la remplir
  gallery.innerHTML = "";

  works.forEach((work) => {
    // Crée un élément <figure> pour chaque travail
    const figure = document.createElement("figure");

    // Crée l'image et lui attribue sa source et son texte alternatif
    const img = document.createElement("img");
    img.src = work.imageUrl;
    img.alt = work.title;

    // Crée la légende avec le titre du travail
    const figcaption = document.createElement("figcaption");
    figcaption.textContent = work.title;

    // Assemble et insère la figure dans la galerie
    figure.appendChild(img);
    figure.appendChild(figcaption);
    gallery.appendChild(figure);
  });
}


// ---------------------------------------------------------------
// FILTRES PAR CATÉGORIE
// ---------------------------------------------------------------

// Conteneur des boutons de filtres
const filtersContainer = document.querySelector(".filters");

/**
 * Génère et affiche les boutons de filtres par catégorie.
 * Inclut un bouton "Tous" qui réinitialise le filtre.
 * @param {Array} categories - Tableau des catégories disponibles
 * @param {Array} works - Tableau complet des travaux (pour le filtre "Tous")
 */
function displayFilters(categories, works) {

  // Crée le bouton "Tous" qui affiche l'ensemble des travaux
  const btnTous = document.createElement("button");
  btnTous.textContent = "Tous";
  btnTous.classList.add("filter-btn", "active");
  btnTous.addEventListener("click", function() {
    removeActive();
    btnTous.classList.add("active");
    displayWorks(works);
  });
  filtersContainer.appendChild(btnTous);

  // Crée un bouton par catégorie pour filtrer les travaux correspondants
  categories.forEach(function(category) {
    const btn = document.createElement("button");
    btn.textContent = category.name;
    btn.classList.add("filter-btn");
    btn.addEventListener("click", function() {
      removeActive();
      btn.classList.add("active");
      // Filtre les travaux dont la catégorie correspond au bouton cliqué
      const worksFiltered = works.filter(function(work) {
        return work.categoryId === category.id;
      });
      displayWorks(worksFiltered);
    });
    filtersContainer.appendChild(btn);
  });
}

// Retire la classe "active" de tous les boutons de filtre
function removeActive() {
  const allButtons = document.querySelectorAll(".filter-btn");
  allButtons.forEach(function(btn) {
    btn.classList.remove("active");
  });
}


// ---------------------------------------------------------------
// INITIALISATION DE LA PAGE
// ---------------------------------------------------------------

/**
 * Point d'entrée : récupère les données et initialise la galerie et les filtres.
 */
async function init() {
  const works = await fetchWorks();
  displayWorks(works);
  const categories = await fetchCategories();
  displayFilters(categories, works);
}

init();


// ---------------------------------------------------------------
// MODE ÉDITION (ADMIN)
// ---------------------------------------------------------------

// Récupère les éléments liés au mode édition
const loginBtn = document.querySelector("#login-btn");
const editBanner = document.querySelector("#edit-banner");
const filters = document.querySelector("#filters");

// Vérifie si un token admin est présent en session
const token = sessionStorage.getItem("token");

if (token) {
    // Affiche le bandeau mode édition
    editBanner.style.display = "block";

    // Cache les filtres (non pertinents en mode admin)
    filters.style.display = "none";

    // Change le libellé "login" en "logout" dans le menu
    loginBtn.textContent = "logout";

    // Rend visible le bouton "modifier" de la galerie
    const editBtn = document.querySelector("#edit-btn");
    editBtn.style.display = "block";

    // Au clic sur logout : supprime le token et redirige vers l'accueil
    loginBtn.addEventListener("click", function() {
        sessionStorage.removeItem("token");
        window.location.href = "index.html";
    });
}
