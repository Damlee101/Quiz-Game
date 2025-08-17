// Quiz Application Script
// This script handles the quiz functionality including loading questions, checking answers, and displaying results.
const quizQuestions = [
    // Array of quiz questions, each with a question, options, and the correct answer
    {
        question: "1. " + "Who is the frontend instructor in Kodecamp?",
        options: ["Mark Zurkerberg", "Donald Trump", "Akinuliola Akinbobola", "Elon Musk"],
        correct: "Akinuliola Akinbobola"
    },
    {
        question: "2. " + "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: "Paris"
    },
    {
        question: "3. " + "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correct: "Mars"
    },
    {
        question: "4. " + "How many continents are there in the world?",
        options: [4, 5, 7, 10],
        correct: 7
    },
    {
        question: "5. " + "What is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correct: "Jupiter"
    },
    {
        question: "6. " + "Which ocean is the largest in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: "Pacific Ocean"
    },
    {
        question: "7. " + "Which country is known as the “Land of the Rising Sun”?",
        options: ["China", "Japan", "Thailand", "South Korea"],
        correct: "Japan"
    },
    {
        question: "8. " + "What is the fastest land animal?",
        options: ["Cheetah", "Lion", "Tiger", "Leopard"],
        correct: "Cheetah"
    },
    {
        question: "9. " + "How many days are there in a leap year?",
        options: [365, 366, 370, 375],
        correct: 366
    },
    {
        question: "10. " + "Who is the current president of Nigeria",
        options: ["Musa Yar'adua", "Goodluck Johnatan", "Bola Tinubu", "Sanusi Lamido"],
        correct: "Bola Tinubu"
    }
];

// Variables to track the current question index and score
let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const feedbackElement = document.getElementById('feedback');
const scoreElement = document.getElementById('score');
const nextButton = document.getElementById('next-btn');

// Function to load the current question and options
function loadQuestion() {
    feedbackElement.textContent = "";
    nextButton.style.display = "none";

    let currentQuestion = quizQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    optionsElement.innerHTML = "";
    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option");
        button.onclick = () => checkAnswer(option);
        optionsElement.appendChild(button);
    });

    scoreElement.textContent = `Score: ${score}`;
}

// Function to check the selected answer
function checkAnswer(selectedOption) {
    let correctAnswer = quizQuestions[currentQuestionIndex].correct;

    const allButtons = document.querySelectorAll(".option");
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedOption === correctAnswer) {
        feedbackElement.textContent = "✅ Correct!";
        score++;
    } else {
        feedbackElement.textContent = `❌ Wrong! Correct answer: ${correctAnswer}`;
    };

    // Change button colors based on the answer
    allButtons.forEach(btn => {
        if (btn.textContent == correctAnswer) {
            btn.style.color = "blue";
        } else {
            btn.style.color = "darkred";
        }
    });


    scoreElement.textContent = `Score: ${score}`;
    nextButton.style.display = "block";
}

// Event listener for the next button
nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showFinalScore();
    }
});

// Function to display the final score
function showFinalScore() {
    questionElement.textContent = "Quiz Completed!";
    optionsElement.innerHTML = "";
    feedbackElement.textContent = `Your final score is ${score} out of ${quizQuestions.length}`;
    nextButton.style.display = "none";
}

// Start quiz
loadQuestion();