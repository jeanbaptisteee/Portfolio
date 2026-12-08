const paysage = document.getElementById("paysage");
const boutons = document.querySelectorAll(".saisons button");

boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
        const saison = bouton.dataset.saison;

        document.documentElement.className = saison;
        paysage.src = "images/" + saison + ".webp";
        paysage.alt = "Décor du jeu des Amazones, " + bouton.textContent.toLowerCase();

        boutons.forEach(b => b.setAttribute("aria-pressed", b === bouton));
    });
});

const grille = document.getElementById("grille");
const voirTout = document.getElementById("voir-tout");

voirTout.addEventListener("click", () => {
    const ouvert = grille.classList.toggle("tout");
    voirTout.textContent = ouvert ? "Voir moins de projets" : "Voir tous mes projets";
    voirTout.setAttribute("aria-expanded", ouvert);
});

const form = document.querySelector("form");
const retour = document.getElementById("retour");

form.addEventListener("submit", async e => {
    e.preventDefault();
    const envoyer = form.querySelector("button");
    envoyer.disabled = true;
    retour.textContent = "Envoi en cours...";

    try {
        const reponse = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });
        if (!reponse.ok) throw new Error(reponse.status);

        form.reset();
        retour.textContent = "Message envoyé, merci !";
    } catch (err) {
        retour.textContent = "Le message n'est pas parti. Réessayez ou écrivez-moi directement par mail.";
    }

    envoyer.disabled = false;
});
