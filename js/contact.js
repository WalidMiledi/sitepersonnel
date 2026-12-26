
const FORM_SPREE_URL = "https://formspree.io/f/meakvrvn";

const form = document.getElementById("contactForm");
const statut = document.getElementById("messageStatut");
const btnEnvoyer = document.getElementById("btnEnvoyer");

const champs = {
    nom: document.getElementById("nom"),
    email: document.getElementById("email"),
    sujet: document.getElementById("sujet"),
    message: document.getElementById("message")
};

const erreurs = {
    nom: document.getElementById("erreur-nom"),
    email: document.getElementById("erreur-email"),
    sujet: document.getElementById("erreur-sujet"),
    message: document.getElementById("erreur-message")
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cacherErreurs() {
    for (const cle in champs) {
        champs[cle].classList.remove("erreur");
        erreurs[cle].style.display = "none";
    }
}

function afficherErreur(cle) {
    champs[cle].classList.add("erreur");
    erreurs[cle].style.display = "block";
}

/* Valide le formulaire avant envoi */
function validerFormulaire() {
    cacherErreurs();
    let valide = true;

    if (champs.nom.value.trim() === "") {
        afficherErreur("nom");
        valide = false;
    }

    if (champs.email.value.trim() === "" || !EMAIL_REGEX.test(champs.email.value.trim())) {
        afficherErreur("email");
        valide = false;
    }

    if (champs.sujet.value.trim() === "") {
        afficherErreur("sujet");
        valide = false;
    }

    if (champs.message.value.trim() === "") {
        afficherErreur("message");
        valide = false;
    }

    return valide;
}

function afficherStatut(succes, texte) {
    statut.style.display = "block";
    statut.className = "card";
    statut.classList.add(succes ? "succes" : "erreur");
    statut.textContent = texte;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validerFormulaire()) {
        afficherStatut(false, "Veuillez corriger les erreurs surlignées ci-dessus.");
        return;
    }

    btnEnvoyer.disabled = true;
    btnEnvoyer.textContent = "Envoi en cours...";

    const donnees = new FormData(form);

    fetch(FORM_SPREE_URL, {
        method: "POST",
        body: donnees,
        headers: { Accept: "application/json" }
    })
        .then(function (reponse) {
            if (reponse.ok) {
                afficherStatut(true, "Votre message a été envoyé avec succès !");
                form.reset();
            } else {
                throw new Error("Échec de l'envoi");
            }
        })
        .catch(function () {
            afficherStatut(false, "Une erreur est survenue lors de l'envoi. Réessayez plus tard ou écrivez directement à walid.miledi.10@gmail.com.");
        })
        .finally(function () {
            btnEnvoyer.disabled = false;
            btnEnvoyer.textContent = "Envoyer le message";
        });
});
