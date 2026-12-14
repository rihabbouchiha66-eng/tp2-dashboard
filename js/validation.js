function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function verifierEmail(champ) {
  return verifier(champ, regexEmail.test(champ.value) ? "" : "Adresse e-mail invalide");
}

function verifierMotDePasse(champ) {
  const ok = champ.value.length >= 8 && /\d/.test(champ.value);
  return verifier(champ, ok ? "" : "8 caractères minimum, dont un chiffre");
}

const connexion = document.querySelector("#connexion");

if (connexion) {
  connexion.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailOk = verifierEmail(document.querySelector("#email"));
    const motDePasseOk = verifierMotDePasse(document.querySelector("#password"));
    if (emailOk && motDePasseOk) {
      window.location.href = "dashboard.html";
    }
  });
}

const inscription = document.querySelector("#inscription");

if (inscription) {
  inscription.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = document.querySelector("#nom");
    const motDePasse = document.querySelector("#password");
    const confirmation = document.querySelector("#confirmation");

    const nomOk = verifier(nom, nom.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères");
    const emailOk = verifierEmail(document.querySelector("#email"));
    const motDePasseOk = verifierMotDePasse(motDePasse);
    const confirmationOk = verifier(confirmation, confirmation.value === motDePasse.value ? "" : "Les mots de passe ne correspondent pas");

    if (nomOk && emailOk && motDePasseOk && confirmationOk) {
      window.location.href = "dashboard.html";
    }
  });
}