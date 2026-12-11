
const questions = [
  {
    question: "What is JavaScript?",
    answers: [
      "A programming language",
      "A database",
      "An operating system",
      "A web browser"
    ],
    correctAnswer: 0
  },
  {
    question: "Which keyword declares a variable in JavaScript?",
    answers: ["print", "let", "display", "define"],
    correctAnswer: 1
  },
  {
    question: "Which method selects an HTML element by its ID?",
    answers: [
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.createElement()",
      "document.getElementsByClassName()"
    ],
    correctAnswer: 1
  },
  {
    question: "Which symbol is used for strict equality?",
    answers: ["=", "==", "===", "!="],
    correctAnswer: 2
  },
  {
    question: "Which method adds an event listener?",
    answers: [
      "addEvent()",
      "listen()",
      "addEventListener()",
      "clickEvent()"
    ],
    correctAnswer: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Select HTML elements
const questionElement = document.querySelector("#question");
const answerContainer = document.querySelector("#answers");
const nextButton = document.querySelector("#next-btn");
const scoreElement = document.querySelector("#score");

// Display a question
function displayQuestion() {
  selectedAnswer = null;

  const currentQuestion = questions[currentQuestionIndex];

  questionElement.textContent = currentQuestion.question;

  answerContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", () => {
      selectAnswer(index, button);
    });

    answerContainer.appendChild(button);
  });

  nextButton.disabled = true;
  nextButton.textContent =
    currentQuestionIndex === questions.length - 1
      ? "Finish Quiz"
      : "Next";
}

// Handle answer selection
function selectAnswer(index, button) {
  if (selectedAnswer !== null) return;

  selectedAnswer = index;

  const currentQuestion = questions[currentQuestionIndex];

  const answerButtons = answerContainer.querySelectorAll("button");

  answerButtons.forEach((btn) => {
    btn.disabled = true;
  });

  if (selectedAnswer === currentQuestion.correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("incorrect");

    answerButtons[currentQuestion.correctAnswer]
      .classList.add("correct");
  }

  nextButton.disabled = false;
}

// Move to the next question
function nextQuestion() {
  if (selectedAnswer === null) return;

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    displayQuestion();
  } else {
    showFinalScore();
  }
}

// Display final score
function showFinalScore() {
  questionElement.textContent = "Quiz Completed!";

  answerContainer.innerHTML = `
    <h2>Your final score is ${score} out of ${questions.length}</h2>
    <p>You scored ${Math.round((score / questions.length) * 100)}%.</p>
  `;

  nextButton.style.display = "none";
}

// Next button event
nextButton.addEventListener("click", nextQuestion);

// Start the quiz
displayQuestion();
