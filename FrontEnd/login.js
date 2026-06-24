/* ============================================================
   LOGIN - Gestion de l'authentification administrateur
   Envoie les identifiants à l'API et stocke le token en session
   ============================================================ */


// ---------------------------------------------------------------
// SÉLECTION DES ÉLÉMENTS DU DOM
// ---------------------------------------------------------------

const formulaire = document.querySelector("#formulaire-connexion");

const email = document.querySelector("#email");

const motDePasse = document.querySelector("#mot-de-passe");

const messageErreur = document.querySelector("#message-erreur");


// ---------------------------------------------------------------
// SOUMISSION DU FORMULAIRE DE CONNEXION
// ---------------------------------------------------------------

const API_URL = "http://localhost:5678/api";

formulaire.addEventListener("submit", async function(event) {
    event.preventDefault();

    const reponse = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email.value,
            password: motDePasse.value
        })
    });

    if (reponse.ok) {
        const donnees = await reponse.json();
        sessionStorage.setItem("token", donnees.token);
        window.location.href = "index.html";
    } else {
        messageErreur.textContent = "Email ou mot de passe incorrect";
    }
});
