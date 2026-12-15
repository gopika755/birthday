
// =====================================
// MYSTERY ENVELOPES - FLIP & REVEAL
// =====================================

const envelopes = document.querySelectorAll(".mystery-envelope");

const messages = [
    "You dramatic little queen! 😂 Never stop being the funniest person in my life. And yes, your baddie era is still waiting for mom's approval!",

    "Your challenge: recreate our school memories, take silly selfies, eat together and make more unforgettable memories!",

    "No matter how far life takes us, you'll always have a special place in my heart. Thank you for being my person. Love you, Swetha! ♡"
];

envelopes.forEach((envelope, index) => {

    const messageElement = envelope.querySelector(".envelope-message");

    messageElement.textContent = messages[index];

    envelope.type = "button";

    envelope.setAttribute("aria-pressed", "false");

    envelope.addEventListener("click", () => {

        envelope.classList.toggle("flipped");

        const isFlipped = envelope.classList.contains("flipped");

        envelope.setAttribute("aria-pressed", isFlipped);

    });

});
// =====================================
// OUR TRAVEL DREAM CARD
// =====================================

const travelButton = document.querySelector("#travelOpenBtn");
const travelDetails = document.querySelector("#travelDetails");

travelButton.addEventListener("click", () => {

    travelDetails.hidden = !travelDetails.hidden;

    travelButton.textContent = travelDetails.hidden
        ? "Open Our Travel Dream ✧"
        : "Close Our Travel Dream ♡";

});

// =====================================
// FRIENDSHIP QUIZ QUESTIONS
// =====================================

const questions = [

    {
        question: "Who usually brings more curry to class?",

        answers: [
            "Me, obviously 😂",
            "Swetha, the curry queen!",
            "We share equally."
        ],

        correct: 1,

        correctMessage:
            "Obviously Swetha! The curry queen herself! 😂"
    },

    {
        question: "Who is more dramatic?",

        answers: [
            "Swetha, no competition!",
            "Gopiee",
            "Both equally"
        ],

        correct: 0,

        correctMessage:
            "You know her too well! Drama queen forever! 😂"
    },

    {
        question: "What is our love language?",

        answers: [
            "Sending gifts",
            "Talking for hours and random video calls",
            "Sleeping"
        ],

        correct: 1,

        correctMessage:
            "Exactly! Talking is our love language! ♡"
    },

    {
        question: "What kind of memories do we love making?",

        answers: [
            "Studying together",
            "Being serious all the time",
            "Random talks, silly moments and endless laughter"
        ],

        correct: 2,

        correctMessage:
            "That's literally us! More memories incoming! 💗"
    }

];


// =====================================
// QUIZ VARIABLES
// =====================================

let currentQuestion = 0;

let score = 0;


// =====================================
// HTML ELEMENTS
// =====================================

const questionText = document.querySelector("#questionText");

const answerButtons = document.querySelectorAll(".answer-btn");

const answerFeedback = document.querySelector("#answerFeedback");

const nextButton = document.querySelector("#nextQuestion");

const questionNumber = document.querySelector("#questionNumber");

const quizScore = document.querySelector("#quizScore");

const progressFill = document.querySelector("#progressFill");

const quizBox = document.querySelector(".quiz-box");

const quizResult = document.querySelector("#quizResult");

const resultTitle = document.querySelector("#resultTitle");

const resultMessage = document.querySelector("#resultMessage");

const restartButton = document.querySelector("#restartQuiz");


// =====================================
// SHOW QUESTION
// =====================================

function showQuestion() {

    const question = questions[currentQuestion];

    questionText.textContent = question.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    quizScore.textContent = `Score: ${score}`;

    progressFill.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    answerFeedback.textContent = "";

    nextButton.hidden = true;

    answerButtons.forEach((button, index) => {

        button.textContent = question.answers[index];

        button.disabled = false;

        button.classList.remove("correct", "wrong");

    });

}


// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer(selectedIndex) {

    const question = questions[currentQuestion];

    const correctAnswer = question.correct;

    // Disable all answer buttons

    answerButtons.forEach(button => {

        button.disabled = true;

    });

    // Correct answer

    if (selectedIndex === correctAnswer) {

        score++;

        answerButtons[selectedIndex].classList.add("correct");

        answerFeedback.textContent = question.correctMessage;

    }

    // Wrong answer

    else {

        answerButtons[selectedIndex].classList.add("wrong");

        answerButtons[correctAnswer].classList.add("correct");

        answerFeedback.textContent =
            "Wrong answer! 😂 You should know this by now!";

    }

    // Update score

    quizScore.textContent = `Score: ${score}`;

    // Show next button

    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See My Result ♡"
            : "Next Question →";

}


// =====================================
// ANSWER BUTTON EVENTS
// =====================================

answerButtons.forEach((button, index) => {

    button.type = "button";

    button.addEventListener("click", () => {

        if (!button.disabled) {

            checkAnswer(index);

        }

    });

});


// =====================================
// NEXT QUESTION
// =====================================

nextButton.type = "button";

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    }

    else {

        showResult();

    }

});


// =====================================
// SHOW FINAL RESULT
// =====================================

function showResult() {

    quizBox.hidden = true;

    quizResult.hidden = false;

    quizResult.classList.add("show");

    resultTitle.textContent = `You scored ${score}/4!`;

    if (score === 4) {

        resultMessage.textContent =
            "PERFECT! 🥹 You know our friendship by heart! You're officially the best memory keeper! 💗";

    }

    else if (score >= 2) {

        resultMessage.textContent =
            "Pretty good! You remember our little moments! Here's to making thousands more! ♡";

    }

    else {

        resultMessage.textContent =
            "SWETHA!!! Excuse me?! 😂 Do you even know us? Time to revise our friendship memories! 💕";

    }

}


// =====================================
// RESTART QUIZ
// =====================================

restartButton.type = "button";

restartButton.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    quizBox.hidden = false;

    quizResult.hidden = true;

    quizResult.classList.remove("show");

    showQuestion();

});


// =====================================
// START GAME
// =====================================

showQuestion();