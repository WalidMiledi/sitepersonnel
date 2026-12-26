

const TOTAL_QUESTIONS = 12;
const NOTE_SUR = 20;

const reponsesCorrectes = {
    q1: { ans: "b", text: "HyperText Markup Language" },
    q2: { ans: "b", text: "<main>" },
    q3: { ans: "c", text: "&lt;img&gt;" },
    q4: { ans: "b", text: "href" },
    q5: { ans: "a", text: "Cascading Style Sheets" },
    q6: { ans: "a", text: "color" },
    q7: { ans: "b", text: "#monId" },
    q8: { ans: "a", text: "background-color" },
    q9: { ans: "c", text: "JavaScript" },
    q10: { ans: "b", text: "let" },
    q11: { ans: "a", text: "Document Object Model" },
    q12: { ans: "a", text: "onclick" }
};

function corrigerQuiz() {
    let score = 0;
    const sansReponse = [];
    const erreurs = [];

    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const qName = "q" + i;
        const selecte = document.querySelector(`input[name="${qName}"]:checked`);

        if (!selecte) {
            sansReponse.push(i);
        } else if (selecte.value === reponsesCorrectes[qName].ans) {
            score++;
        } else {
            erreurs.push({ num: i, bonne: reponsesCorrectes[qName].text });
        }
    }

    const noteSur20 = (score / TOTAL_QUESTIONS) * NOTE_SUR;

    const resultat = document.getElementById("resultat");
    resultat.style.display = "block";

    let html = "";
    html += "<h2>Résultat du quiz</h2>";
    html += `<p><strong>Votre note : ${score} / ${TOTAL_QUESTIONS}, soit ${noteSur20.toFixed(1)} / ${NOTE_SUR}</strong></p>`;

    if (score === TOTAL_QUESTIONS) {
        html += "<p>Félicitations, vous avez répondu juste à toutes les questions !</p>";
    } else {
        if (sansReponse.length > 0) {
            html += `<h3>Questions sans réponse :</h3><ul>`;
            sansReponse.forEach(num => {
                html += `<li>Question ${num}</li>`;
            });
            html += "</ul>";
        }

        if (erreurs.length > 0) {
            html += `<h3>Réponses attendues pour les questions erronées :</h3><ul>`;
            erreurs.forEach(e => {
                html += `<li>Question ${e.num} : ${e.bonne}</li>`;
            });
            html += "</ul>";
        }
    }

    resultat.innerHTML = html;
}

function recommencerQuiz() {
    document.getElementById("quizForm").reset();
    const resultat = document.getElementById("resultat");
    resultat.style.display = "none";
    resultat.innerHTML = "";
}

document.getElementById("btnValider").addEventListener("click", corrigerQuiz);
document.getElementById("btnRecommencer").addEventListener("click", recommencerQuiz);
