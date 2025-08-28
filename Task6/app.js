const questions = [
  {
    text: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answerIndex: 1
  },
  {
    text: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Mark Twain"],
    answerIndex: 1
  },
  {
    text: "What is the capital of Japan?",
    options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
    answerIndex: 2
  },
  {
    text: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answerIndex: 1
  },
  {
    text: "Which is the largest ocean on Earth?",
    options: ["Indian Ocean", "Atlantic Ocean", "Arctic Ocean", "Pacific Ocean"],
    answerIndex: 3
  }
];

let shuffledQuestions, currentIndex, score, timer, timeLeft;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.getElementById("progress");
const timerEl = document.getElementById("timer");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startQuiz() {
  shuffledQuestions = shuffleArray([...questions]);
  currentIndex = 0;
  score = 0;
  quizEl.classList.remove("hidden");
  resultEl.classList.add("hidden");
  loadQuestion();
}

function loadQuestion() {
  resetState();
  const q = shuffledQuestions[currentIndex];
  questionEl.textContent = q.text;
  const shuffledOptions = shuffleArray(q.options.map((opt, i) => ({ opt, i })));

  shuffledOptions.forEach(({ opt, i }) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = i;
    input.addEventListener("change", () => {
      nextBtn.disabled = false;
    });
    label.appendChild(input);
    label.append(opt);
    optionsEl.appendChild(label);
  });

  progressEl.textContent = `Q${currentIndex + 1} of ${shuffledQuestions.length}`;
  startTimer();
}

function resetState() {
  optionsEl.innerHTML = "";
  nextBtn.disabled = true;
  clearInterval(timer);
  timeLeft = 20;
  timerEl.textContent = `⏳ ${timeLeft}s`;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏳ ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      handleAnswer(null); // no answer = wrong
    }
  }, 1000);
}

function handleAnswer(selectedIndex) {
  const q = shuffledQuestions[currentIndex];
  if (selectedIndex === q.answerIndex) {
    score++;
  }

  currentIndex++;
  if (currentIndex < shuffledQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

nextBtn.addEventListener("click", () => {
  const selectedOption = document.querySelector("input[name='option']:checked");
  handleAnswer(selectedOption ? parseInt(selectedOption.value) : null);
});

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${shuffledQuestions.length}`;
}

restartBtn.addEventListener("click", startQuiz);
startQuiz();
