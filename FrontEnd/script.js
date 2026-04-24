
  // ==============================
// ÉTAPE 1 : Affichage des travaux
// ==============================

// 1. On récupère la galerie dans le HTML
const gallery = document.querySelector(".gallery");

// 2. Fonction qui récupère les travaux depuis l'API
async function fetchWorks() {
  const response = await fetch("http://localhost:5678/api/works");
  const works = await response.json();
  return works;
}

// 3. Fonction qui affiche les travaux dans la galerie
function displayWorks(works) {
  gallery.innerHTML = ""; // On vide la galerie avant d'afficher

  works.forEach((work) => {
    // On crée une balise <figure>
    const figure = document.createElement("figure");

    // On crée l'image
    const img = document.createElement("img");
    img.src = work.imageUrl;
    img.alt = work.title;

    // On crée la légende
    const figcaption = document.createElement("figcaption");
    figcaption.textContent = work.title;

    // On assemble : image + légende dans la figure
    figure.appendChild(img);
    figure.appendChild(figcaption);

    // On ajoute la figure dans la galerie
    gallery.appendChild(figure);
  });
}

// 4. On lance tout au chargement de la page
async function init() {
  const works = await fetchWorks();
  displayWorks(works);
}

init();