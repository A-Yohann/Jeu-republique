const mots = [
    { mot: "liberte", question: "Droit fondamental qui permet de s'exprimer librement." },
    { mot: "egalite", question: "Principe selon lequel tous les citoyens sont égaux devant la loi." },
    { mot: "fraternite", question: "Valeur fondée sur la solidarité." },
    { mot: "laicite", question: "Principe garantissant la neutralité de l'État face aux religions." },
    { mot: "democratie", question: "Système politique où le peuple exerce le pouvoir." },
    { mot: "justice", question: "Valeur qui assure l'application équitable des lois." }
];

let motSecret;
let lettresTrouvees = [];
let erreurs = 0;
const maxErreurs = 6;

const motElt = document.getElementById("mot");
const errElt = document.getElementById("erreurs");
const msgElt = document.getElementById("message");
const clavier = document.getElementById("clavier");
const questionElt = document.getElementById("question");
const partiesGuillotine = document.querySelectorAll(".guil");
const lame = document.querySelector(".lame");
const sang = document.getElementById("sang");
const tete = document.getElementById("tete");

function nouvellePartie() {
    const choix = mots[Math.floor(Math.random() * mots.length)];
    motSecret = choix.mot;
    lettresTrouvees = [];
    erreurs = 0;

    errElt.textContent = erreurs;
    msgElt.textContent = "";
    msgElt.className = "";
    questionElt.textContent = "Question : " + choix.question;

    afficherMot();
    dessinerClavier();
    dessinerGuillotine();

    // Réinitialiser lame, sang et emoji
    lame.style.display = "none";
    lame.style.top = "10px";
    sang.style.display = "none";
    tete.textContent = "😄";
}

function afficherMot() {
    motElt.textContent = motSecret
        .split("")
        .map(l => lettresTrouvees.includes(l) ? l : "_")
        .join(" ");
}

function dessinerClavier() {
    clavier.innerHTML = "";
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(l => {
        const b = document.createElement("button");
        b.textContent = l;
        b.onclick = () => jouerLettre(l, b);
        clavier.appendChild(b);
    });
}

function dessinerGuillotine() {
    partiesGuillotine.forEach((p, i) => {
        if (p.classList.contains("lame") || p.classList.contains("panier")) return;
        p.style.display = i < erreurs ? "block" : "none";
    });

    // Afficher lame si avant dernière erreur
    if (erreurs === maxErreurs - 1) {
        lame.style.display = "block";
    }

    // Descente de la lame si dernière erreur
    if (erreurs >= maxErreurs) {
        lame.style.top = "150px";
        setTimeout(() => {
            sang.style.display = "block";
        }, 1000);
    }

    // Changement d'humeur du smiley selon erreurs
    if (erreurs === 0) tete.textContent = "😄";
    else if (erreurs === 1 || erreurs === 2) tete.textContent = "😐";
    else if (erreurs === 3 || erreurs === 4) tete.textContent = "😨";
    else if (erreurs >= 5) tete.textContent = "😵";
}

function desactiverClavier() {
    clavier.querySelectorAll("button").forEach(b => b.disabled = true);
}

function jouerLettre(l, bouton) {
    bouton.disabled = true;

    if (motSecret.includes(l)) {
        lettresTrouvees.push(l);
        afficherMot();

        if (motSecret.split("").every(c => lettresTrouvees.includes(c))) {
            msgElt.textContent = "🎉 Bravo !";
            msgElt.className = "gagne";
            desactiverClavier();
        }
    } else {
        erreurs++;
        errElt.textContent = erreurs;
        dessinerGuillotine();

        if (erreurs >= maxErreurs) {
            msgElt.textContent = "❌ Perdu ! La réponse était : " + motSecret;
            msgElt.className = "perdu";
            desactiverClavier();
        }
    }
}

// Lancer la première partie
nouvellePartie();
