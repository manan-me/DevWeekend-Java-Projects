const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "JavaScript", "Python"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "What tag is used for the largest heading in HTML?",
        options: ["<h6>", "<heading>", "<h1>", "<head>"],
        answer: "<h1>"
    },
    {
        question: "Which of these is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Integer", "Undefined"],
        answer: "Integer"
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Module", "Display Output Mode", "Document Order Map"],
        answer: "Document Object Model"
    },
    {
        question: "Which symbol is used for single line comments in JavaScript?",
        options: ["#", "//", "/*", "--"],
        answer: "//"
    },
    {
        question: "What will typeof null return?",
        options: ["null", "undefined", "object", "string"],
        answer: "object"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "append()"],
        answer: "push()"
    },
    {
        question: "What does === check?",
        options: ["Only value", "Only type", "Value and type both", "Neither"],
        answer: "Value and type both"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["let", "var", "const", "static"],
        answer: "const"
    }
]

let currentIndex = 0
let score = 0

const questionEl = document.getElementById("question")
const optionsEl = document.getElementById("options")
const nextBtn = document.getElementById("next-btn")
const questionCount = document.getElementById("question-count")
const scoreCount = document.getElementById("score-count")
const quizBox = document.getElementById("quiz-box")
const resultBox = document.getElementById("result-box")
const finalScore = document.getElementById("final-score")
const restartBtn = document.getElementById("restart-btn")

function loadQuestion() {
    const current = questions[currentIndex]
    questionEl.innerText = current.question
    optionsEl.innerHTML = ""
    questionCount.innerText = `Question ${currentIndex + 1} of ${questions.length}`

    current.options.forEach((opt) => {
        const btn = document.createElement("button")
        btn.innerText = opt
        btn.classList.add("option")
        btn.addEventListener("click", () => selectAnswer(btn, opt))
        optionsEl.appendChild(btn)
    })
}

function selectAnswer(btn, selected) {
    const correct = questions[currentIndex].answer

    document.querySelectorAll(".option").forEach((b) => {
        b.classList.add("disabled")
        if (b.innerText === correct) b.classList.add("correct")
    })

    if (selected === correct) {
        btn.classList.add("correct")
        score++
        scoreCount.innerText = `Score: ${score}`
    } else {
        btn.classList.add("wrong")
    }
}

nextBtn.addEventListener("click", () => {
    currentIndex++
    if (currentIndex < questions.length) {
        loadQuestion()
    } else {
        quizBox.style.display = "none"
        resultBox.style.display = "block"
        finalScore.innerText = `${score} / ${questions.length}`
    }
})

restartBtn.addEventListener("click", () => {
    currentIndex = 0
    score = 0
    scoreCount.innerText = "Score: 0"
    quizBox.style.display = "block"
    resultBox.style.display = "none"
    loadQuestion()
})

loadQuestion()