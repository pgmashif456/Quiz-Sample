 const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyperlinking Text Marking Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: "CSS"
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["Python Script", "Django", "React", "Node.js"],
    answer: "Python Script"
  },
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["&lt;script&gt;", "&lt;js&gt;", "&lt;javascript&gt;", "&lt;code&gt;"],
    answer: "&lt;script&gt;"
  },
  {
    question: "Inside which HTML element do we put the CSS?",
    options: ["&lt;css&gt;", "&lt;style&gt;", "&lt;link&gt;", "&lt;script&gt;"],
    answer: "&lt;style&gt;"
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("next-btn");         
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const quizContainer = document.getElementById("quiz");

let currentQuestion = 0;
let score = 0;
let selectedOption = "";

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.innerHTML = current.question;
  progressText.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;

  optionsEl.forEach((btn, index) => {
    btn.innerHTML = current.options[index];
    btn.classList.remove("selected");
    btn.disabled = false;
  });

  nextBtn.disabled = true;
  selectedOption = "";
}

optionsEl.forEach((btn) => {
  btn.addEventListener("click", () => {
    optionsEl.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedOption = btn.innerHTML;
    nextBtn.disabled = false;
  });
});

nextBtn.addEventListener("click", () => {
  const correctAnswer = quizData[currentQuestion].answer;
  if (selectedOption === correctAnswer) score++;
  currentQuestion++;
  if (currentQuestion < quizData.length) loadQuestion();
  else showResult();
});

function showResult() {
  quizContainer.innerHTML = `
    <div class="result">
      <h2>🎉 Quiz Completed!</h2>
      <p>You scored <strong>${score}</strong> out of <strong>${quizData.length}</strong></p>
      <button onclick="restartQuiz()">Restart 🔄</button>
    </div>`;
}

function restartQuiz() {
  setTimeout(() => location.reload(), 200);
}

loadQuestion();