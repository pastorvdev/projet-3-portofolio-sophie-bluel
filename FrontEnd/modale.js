/* ============================================================
   MODALE - Gestion de la fenêtre modale d'administration
   Permet d'afficher, ajouter et supprimer des travaux
   ============================================================ */

// ---------------------------------------------------------------
// SÉLECTION DES ÉLÉMENTS DU DOM
// ---------------------------------------------------------------

const btnFermer = document.querySelector("#btn-fermer")
const fondModale = document.querySelector("#fond-modale")
const btnModifier = document.querySelector("#btn-modifier")
const modale = document.querySelector("#modale")
const btnAjouterPhoto = document.querySelector("#btn-ajouter-photo")
const conteneurGalerie = document.querySelector("#conteneur-galerie")
const vueGalerie = document.querySelector("#vue-galerie")
const vueFormulaire = document.querySelector("#vue-formulaire")
const btnRetour = document.querySelector("#retour")
const tokenAdmin = sessionStorage.getItem("token")

// Éléments du formulaire d'ajout
const champPhoto = document.querySelector("#champ-photo")
const apercu = document.querySelector("#apercu")
const iconeDefaut = document.querySelector("#icone-defaut")
const saisieTitre = document.querySelector("#titre")
const selectCategorie = document.querySelector("#categorie")
const btnValider = document.querySelector("#btn-valider")
const btnDeposer = document.querySelector("#btn-deposer")
const infoDepot = document.querySelector(".info-depot")


// ---------------------------------------------------------------
// OUVERTURE ET FERMETURE DE LA MODALE
// ---------------------------------------------------------------

function afficherVueGalerie() {
  conteneurGalerie.style.display = "block"
  vueFormulaire.style.display = "none"
}

btnFermer.addEventListener("click", function() {
  fondModale.style.display = "none"
  reinitialiserFormulaire()
})

btnModifier.addEventListener("click", function() {
  fondModale.style.display = "flex"
  afficherVueGalerie()
})

fondModale.addEventListener("click", function() {
  fondModale.style.display = "none"
  reinitialiserFormulaire()
})

modale.addEventListener("click", function(e) {
  e.stopPropagation()
})


// ---------------------------------------------------------------
// NAVIGATION ENTRE LES VUES DE LA MODALE
// ---------------------------------------------------------------

btnAjouterPhoto.addEventListener("click", function() {
  conteneurGalerie.style.display = "none"
  vueFormulaire.style.display = "block"
})

btnRetour.addEventListener("click", function() {
  afficherVueGalerie()
  reinitialiserFormulaire()
})


// ---------------------------------------------------------------
// AFFICHAGE DES TRAVAUX DANS LA MODALE
// ---------------------------------------------------------------

function creerFigureModale(travail) {
  const figure = document.createElement("figure")
  const img = document.createElement("img")
  img.src = travail.imageUrl
  img.alt = travail.title
  const btnSupprimer = document.createElement("button")
  btnSupprimer.textContent = "X"
  btnSupprimer.classList.add("btn-supprimer")
  btnSupprimer.dataset.id = travail.id
  btnSupprimer.addEventListener("click", function() {
    fetch(`${API_URL}/works/${travail.id}`, {
      method: 'DELETE',
      headers: { "Authorization": `Bearer ${tokenAdmin}` }
    }).then(reponse => {
      if (reponse.ok) {
        figure.remove()
        recupererTravaux().then(travaux => afficherTravaux(travaux))
      }
    })
  })
  figure.appendChild(img)
  figure.appendChild(btnSupprimer)
  return figure
}

function afficherTravauxModale(travaux) {
  vueGalerie.innerHTML = ""
  travaux.forEach(travail => vueGalerie.appendChild(creerFigureModale(travail)))
}


// ---------------------------------------------------------------
// FORMULAIRE D'AJOUT DE PHOTO
// ---------------------------------------------------------------

async function remplirCategories() {
  const categories = await recupererCategories()
  categories.forEach(cat => {
    const option = document.createElement("option")
    option.value = cat.id
    option.textContent = cat.name
    selectCategorie.appendChild(option)
  })
}

function verifierFormulaire() {
  const aPhoto = champPhoto.files.length > 0
  const aTitre = saisieTitre.value.trim() !== ""
  const aCategorie = selectCategorie.value !== ""
  btnValider.disabled = !(aPhoto && aTitre && aCategorie)
}

champPhoto.addEventListener("change", function() {
  const fichier = this.files[0]
  if (!fichier) return

  if (fichier.size > 4 * 1024 * 1024) {
    console.error("Erreur : l'image ne doit pas dépasser 4 Mo.")
    champPhoto.value = ""
    verifierFormulaire()
    return
  }
  const lecteur = new FileReader()
  lecteur.onload = function(e) {
    apercu.src = e.target.result
    apercu.style.display = "block"
    iconeDefaut.style.display = "none"
    btnDeposer.style.display = "none"
    infoDepot.style.display = "none"
  }
  lecteur.readAsDataURL(fichier)
  verifierFormulaire()
})

saisieTitre.addEventListener("input", verifierFormulaire)
selectCategorie.addEventListener("change", verifierFormulaire)

btnValider.addEventListener("click", async function() {
  const donneesFormulaire = new FormData()
  donneesFormulaire.append("image", champPhoto.files[0])
  donneesFormulaire.append("title", saisieTitre.value.trim())
  donneesFormulaire.append("category", parseInt(selectCategorie.value))

  const reponse = await fetch(`${API_URL}/works`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${tokenAdmin}`
    },
    body: donneesFormulaire
  })

  if (reponse.ok) {
    const nouveauTravail = await reponse.json()
    console.log("Travail ajouté avec succès :", nouveauTravail)
    ajouterTravailGalerie(nouveauTravail)
    ajouterTravailModale(nouveauTravail)
    reinitialiserFormulaire()
    afficherVueGalerie()
  } else {
    console.error("Erreur API :", reponse.status, reponse.statusText)
  }
})

// ---------------------------------------------------------------
// MISE À JOUR DYNAMIQUE DU DOM
// ---------------------------------------------------------------

function ajouterTravailGalerie(travail) {
  galerie.appendChild(creerFigure(travail))
}

function ajouterTravailModale(travail) {
  vueGalerie.appendChild(creerFigureModale(travail))
}

function reinitialiserFormulaire() {
  champPhoto.value = ""
  saisieTitre.value = ""
  selectCategorie.value = ""
  apercu.src = ""
  apercu.style.display = "none"
  iconeDefaut.style.display = "block"
  btnDeposer.style.display = "block"
  infoDepot.style.display = "block"
  btnValider.disabled = true
}


// ---------------------------------------------------------------
// INITIALISATION DE LA MODALE
// ---------------------------------------------------------------

async function initialiserModale() {
  const travaux = await recupererTravaux()
  afficherTravauxModale(travaux)
  await remplirCategories()
}

initialiserModale()
