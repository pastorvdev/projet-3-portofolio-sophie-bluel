/* ============================================================
   LOGIN - Gestion de l'authentification administrateur
   Envoie les identifiants à l'API et stocke le token en session
   ============================================================ */


// ---------------------------------------------------------------
// SÉLECTION DES ÉLÉMENTS DU DOM
// ---------------------------------------------------------------

// Formulaire de connexion
const form = document.querySelector("#login-form");

// Champ email
const email = document.querySelector("#email");

// Champ mot de passe
const password = document.querySelector("#password");

// Zone d'affichage du message d'erreur
const errorMessage = document.querySelector("#error-message");


// ---------------------------------------------------------------
// SOUMISSION DU FORMULAIRE DE CONNEXION
// ---------------------------------------------------------------

// Écoute la soumission du formulaire et tente une connexion via l'API
form.addEventListener("submit", async function(event) {
    // Empêche le rechargement de la page par défaut
    event.preventDefault();

    // Envoie les identifiants à l'API sous forme de JSON
    const response = await fetch("http://localhost:5678/api/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    });

    if (response.ok) {
        // Connexion réussie : stocke le token en session et redirige vers l'accueil
        const data = await response.json();
        sessionStorage.setItem("token", data.token);
        window.location.href = "index.html";
    } else {
        // Connexion échouée : affiche un message d'erreur à l'utilisateur
        errorMessage.textContent = "Email ou mot de passe incorrect";
    }
});
