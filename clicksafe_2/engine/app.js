import { characters, questions } from "./data.js";

let state = {
  selectedCharacter: null,
  filteredQuestions: [],
  currentQuestionIndex: 0,

  phase: "main", // main | sub
  currentSubQuestion: null
};

const characterDiv = document.getElementById("character-select");
const quizDiv = document.getElementById("quiz");

// =========================
// KARAKTEREK
// =========================
function renderCharacters() {
  characterDiv.innerHTML = "<h2>Válassz karaktert:</h2>";

  characters.forEach(char => {
    const btn = document.createElement("button");
    btn.textContent = char.name;

    btn.onclick = () => {
      state.selectedCharacter = char;

      // csak az adott karakter kérdései
      state.filteredQuestions = questions.filter(
        q => q.characterId === char.id
      );

      state.currentQuestionIndex = 0;
      state.phase = "main";

      renderQuestion();
    };

    characterDiv.appendChild(btn);
  });
}

// =========================
// KÉRDÉS RENDER
// =========================
function renderQuestion() {

  // vége
  if (state.currentQuestionIndex >= state.filteredQuestions.length) {
    renderFinish();
    return;
  }

  // =========================
  // SUB QUESTION
  // =========================
  if (state.phase === "sub") {
    const q = state.currentSubQuestion;

    quizDiv.innerHTML = `<h3>${q.question}</h3>`;

    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.textContent = opt.text;

      btn.onclick = () => {
        if (opt.correct) {
          // továbblép
          state.phase = "main";
          state.currentSubQuestion = null;
          state.currentQuestionIndex++;

          renderQuestion();
        } else {
          alert("Rossz válasz!");
        }
      };

      quizDiv.appendChild(btn);
    });

    return;
  }

  // =========================
  // MAIN QUESTION
  // =========================
  const q = state.filteredQuestions[state.currentQuestionIndex];

  quizDiv.innerHTML = `<h3>${q.question}</h3>`;

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt.text;

    btn.onclick = () => {
      state.phase = "sub";
      state.currentSubQuestion = opt.next;

      renderQuestion();
    };

    quizDiv.appendChild(btn);
  });
}

// =========================
// FINISH
// =========================
function renderFinish() {
  quizDiv.innerHTML = `
    <h2>Gratulálok! 🎉</h2>
    <p>Végigcsináltad az összes kérdést.</p>
  `;

  const btn = document.createElement("button");
  btn.textContent = "Újrakezdés";

  btn.onclick = resetGame;

  quizDiv.appendChild(btn);
}

// =========================
// RESET
// =========================
function resetGame() {
  state.selectedCharacter = null;
  state.filteredQuestions = [];
  state.currentQuestionIndex = 0;
  state.phase = "main";
  state.currentSubQuestion = null;

  quizDiv.innerHTML = "";
  renderCharacters();
}

// =========================
// INIT
// =========================
renderCharacters();