/* ============================================================
   MODALE - Gestion de la fenêtre modale d'administration
   Permet d'afficher, ajouter et supprimer des travaux
   ============================================================ */

// ---------------------------------------------------------------
// SÉLECTION DES ÉLÉMENTS DU DOM
// ---------------------------------------------------------------

// Bouton croix pour fermer la modale
const btnModale = document.querySelector("#close-modal")

// Fond semi-transparent qui enveloppe la modale (overlay)
const overlay = document.querySelector("#overlay")

// Bouton "modifier" visible uniquement en mode admin (dans la galerie)
const btnEdit = document.querySelector("#edit-btn")

// Conteneur principal de la modale
const modale = document.querySelector("#modale")

// Bouton "Ajouter une photo" qui bascule vers le formulaire d'ajout
const btnAjouterPhoto = document.querySelector("#btn-ajouterPhoto")

// Vue affichant la galerie des travaux dans la modale
const vueGalerie = document.querySelector("#vue-galerie")

// Vue affichant le formulaire d'ajout de photo dans la modale
const vueFormulaire = document.querySelector("#vue-formulaire")

// Bouton retour pour revenir à la vue galerie depuis le formulaire
const btnRetour = document.querySelector("#retour")

// Récupération du token d'authentification admin stocké en session
// Utilisé pour autoriser les requêtes API protégées (DELETE, POST...)
const tokenAdmin = sessionStorage.getItem("token")


// ---------------------------------------------------------------
// OUVERTURE ET FERMETURE DE LA MODALE
// ---------------------------------------------------------------

// Ferme la modale en cliquant sur la croix (bouton close)
btnModale.addEventListener("click", function() {
   overlay.style.display = "none"
})

// Ouvre la modale en cliquant sur le bouton "modifier" de la galerie
btnEdit.addEventListener("click", function() {
   overlay.style.display = "flex"
})

// Ferme la modale si l'utilisateur clique en dehors (sur l'overlay)
overlay.addEventListener("click", function() {
   overlay.style.display = "none"
})

// Empêche la fermeture de la modale quand on clique À L'INTÉRIEUR
// Sans ça, le clic se propage jusqu'à l'overlay et ferme la modale
modale.addEventListener("click", function(e) {
   e.stopPropagation()
})


// ---------------------------------------------------------------
// NAVIGATION ENTRE LES VUES DE LA MODALE
// ---------------------------------------------------------------

// Passe de la vue galerie à la vue formulaire d'ajout de photo
btnAjouterPhoto.addEventListener("click", function() {
   vueGalerie.style.display = "none"
   vueFormulaire.style.display = "block"
})

// Revient à la vue galerie depuis le formulaire (bouton flèche retour)
btnRetour.addEventListener("click", function() {
   vueGalerie.style.display = "grid"
   vueFormulaire.style.display = "none"
})


// ---------------------------------------------------------------
// AFFICHAGE DES TRAVAUX DANS LA MODALE
// ---------------------------------------------------------------

/**
 * Génère et affiche les travaux dans la galerie de la modale.
 * Chaque travail est représenté par une figure avec une image
 * et un bouton de suppression.
 *
 * @param {Array} works - Tableau des travaux récupérés depuis l'API
 */
function displayWorksModal(works) {
  // Réinitialise le contenu de la galerie avant de la remplir
  vueGalerie.innerHTML = "";

  works.forEach((work) => {
    // Crée un élément <figure> pour chaque travail
    const figure = document.createElement("figure");

    // Crée l'image du travail et lui attribue sa source et son texte alternatif
    const img = document.createElement("img");
    img.src = work.imageUrl;
    img.alt = work.title;

    // ---------------------------------------------------------------
    // BOUTON DE SUPPRESSION D'UN TRAVAIL
    // ---------------------------------------------------------------

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.classList.add("btn-delete")

    // Stocke l'id du travail dans un attribut data pour référence
    deleteButton.dataset.id = work.id

    // Au clic sur le bouton supprimer :
    deleteButton.addEventListener("click", function() {

      // Envoie une requête DELETE à l'API pour supprimer le travail côté serveur
      fetch(`http://localhost:5678/api/works/${work.id}`, {
        method: 'DELETE',
        headers: {
          // Le token est requis pour authentifier l'admin auprès de l'API
          "Authorization": `Bearer ${tokenAdmin}`
        }

      }).then(response => {
        if (response.ok) {
          // Supprime la figure du DOM dans la modale
          figure.remove()

          // Met à jour la galerie principale de la page après suppression
          fetchWorks().then(works => displayWorks(works))
        }
      })
    })

    // Assemble la figure : image + bouton supprimer
    figure.appendChild(img);
    figure.appendChild(deleteButton);

    // Ajoute la figure complète dans la vue galerie de la modale
    vueGalerie.appendChild(figure);
  });
}


// ---------------------------------------------------------------
// INITIALISATION DE LA MODALE
// ---------------------------------------------------------------

/**
 * Récupère les travaux depuis l'API puis les affiche dans la modale.
 * Cette fonction est appelée une fois au chargement de la page
 * pour pré-remplir la galerie de la modale.
 */
async function initModal() {
  const works = await fetchWorks();
  displayWorksModal(works);
}

// Lance l'initialisation dès le chargement du script
initModal();
