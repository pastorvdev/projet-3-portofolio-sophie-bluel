/*modale*/

// Selection des éléments
const btnModale = document.querySelector("#close-modal")
const overlay = document.querySelector("#overlay")
const btnEdit = document.querySelector("#edit-btn")
const modale = document.querySelector("#modale")
const btnAjouterPhoto = document.querySelector("#btn-ajouterPhoto")
const vueGalerie = document.querySelector("#vue-galerie")
const vueFormulaire = document.querySelector("#vue-formulaire")
const btnRetour = document.querySelector("#retour")
// fermer la modale
btnModale.addEventListener("click", function() {
   overlay.style.display = "none"
    });

// ouvrir la modale avec le bouton modifier

btnEdit.addEventListener("click", function() {
   overlay.style.display = "flex"
    });

// fermeture lors d'un click hors de la modale

overlay.addEventListener("click", function() {
   overlay.style.display = "none"
    });

// evite la répétition

modale.addEventListener("click", function(e) {
   e.stopPropagation()
});

// Ajouter photo

btnAjouterPhoto.addEventListener("click", function() {
   vueGalerie.style.display = "none"
   vueFormulaire.style.display = "block"

    });

    btnRetour.addEventListener("click", function() {
   vueGalerie.style.display = "block"
   vueFormulaire.style.display = "none"

    });

    // Ajouter les photos dans la modale

function displayWorksModal(works) {
  vueGalerie.innerHTML = "";

  works.forEach((work) => {
    const figure = document.createElement("figure");

    const img = document.createElement("img");
    img.src = work.imageUrl;
    img.alt = work.title;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";
    deleteButton.classList.add("btn-delete")

// Il faut creer le bouton ajouter photo dans la div #vue-galerie



    figure.appendChild(img);
    figure.appendChild(deleteButton);

    vueGalerie.appendChild(figure);
  });
}
async function init() {
  const works = await fetchWorks();

  displayWorksModal(works);
}

init();