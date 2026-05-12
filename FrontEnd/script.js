
//  On selectione l'élément gallery 
const gallery = document.querySelector(".gallery");

//  Fonction effectuant la requêtes pour récupérer les données "categorie" côté API
async function fetchWorks() {
  const response = await fetch("http://localhost:5678/api/works");
  // Récupére la galerie works depuis l'api
  const works = await response.json();
  // convertit les données en format Json
  return works;
  // La fonction retourne la galerie work  de l'api après avoir été convertit au format json
}

// Fonction qui affiche les travaux dans la galerie
// On utilise le paramétres works, pour creer la gallerie work avec une boucle for  
function displayWorks(works) {
  gallery.innerHTML = ""; 
// On vide la gallerie a chaque nouvelle requête
  works.forEach((work) => {
    // pour chaque item de la gallerie work 
    const figure = document.createElement("figure");
    //  On créer un élément figure dans le html 
    const img = document.createElement("img");
    // On créer un élément img dans le html 
    img.src = work.imageUrl;
    //  permet de renseigner, l'attribut source avec les valeurs récupérer de l'api
    img.alt = work.title;
    // permet de renseigner,  l'attribut  alt avec les valeurs récuper de l'api 
    
    const figcaption = document.createElement("figcaption");
    // Creer l'élément figcaption
    figcaption.textContent = work.title;
    // Renseigne le titre avec la valeur title récupéré ded l'api

    
    figure.appendChild(img);
    // Déclare l'élément img comme élément enfant de figure
    figure.appendChild(figcaption);
    // Déclare l'élément figcaption comme élément enfant de figure
    gallery.appendChild(figure);
    // Déclare l'élément figure comme élément enfant  de gallery
  });
}


// On sélectionne l'élément filters
const filtersContainer = document.querySelector(".filters");

//  Fonction effectuant la requête pour récupérer les données "categorie" côté API
async function fetchCategories() {
  const response = await fetch("http://localhost:5678/api/categories");
  // On récupére les données avecune requête fetch 
  const categories = await response.json();
  // On convertit les donnnées au format Json
  return categories;
  // La fonction retourne le résultat 
}

// Fonction qui affiche les boutons de filtres
function displayFilters(categories, works) {

  // On crée le bouton "Tous" manuellement
  const btnTous = document.createElement("button");
  btnTous.textContent = "Tous";
  // On créer l'intitulé du bouton
  btnTous.classList.add("filter-btn", "active");
  // On attribue les propriété CSS filter-btn et active
  btnTous.addEventListener("click", function() {
  // On créer une function qui change le style du boutton au clic de celui-ci
  removeActive();
  btnTous.classList.add("active");
  // On modifie les propriété CSS du boutton au clic
  displayWorks(works);
  // On affiche les items works 
  });
  filtersContainer.appendChild(btnTous);
  // On déclare l'élément button enfant de filters

  // On crée un bouton par catégorie
  categories.forEach(function(category) {

    const btn = document.createElement("button");
    // On creer les boutons
    btn.textContent = category.name;
    // On nomme les boutons
    btn.classList.add("filter-btn");
    // On attribue le style CSS
    btn.addEventListener("click", function() {
    // On crer l'événement 
      removeActive();
      btn.classList.add("active");
    // On attribue le style lorsque l'événement c'est produit
      const worksFiltered = works.filter(function(work) {
        return work.categoryId === category.id;
      });
      displayWorks(worksFiltered);
    });
    filtersContainer.appendChild(btn);
  });
}

// Fonction qui retire la classe active de tous les boutons
function removeActive() {
  const allButtons = document.querySelectorAll(".filter-btn");
  allButtons.forEach(function(btn) {
    btn.classList.remove("active");
  });
}
// On lance tout au chargement de la page
async function init() {
  const works = await fetchWorks();
  displayWorks(works);
    const categories = await fetchCategories();
  displayFilters(categories, works);
}

init();

/*Mode edition*/

// On récupère les éléments HTML
const loginBtn = document.querySelector("#login-btn");
const editBanner = document.querySelector("#edit-banner");
const filters = document.querySelector("#filters");

// On vérifie si l'utilisateur est connecté
const token = sessionStorage.getItem("token");

if (token) {
    //  On affiche le bandeau mode édition
    editBanner.style.display = "block";

    //  On cache les filtres
    filters.style.display = "none";

    //  On change "login" en "logout"
    loginBtn.textContent = "logout";

    const editBtn = document.querySelector("#edit-btn");
editBtn.style.display = "block";

    //  Au clic sur logout → on déconnecte
    loginBtn.addEventListener("click", function() {
        sessionStorage.removeItem("token");
        window.location.href = "index.html";
    });
}