
const passages = [
    "The quick brown fox jumps over the lazy dog. Practice makes a person perfect. Keep learning and improving every day.",

    "Programming is not just about writing code. It is about solving problems and creating solutions that make life easier.",

    "Success comes from consistency and patience. Small improvements every day can lead to extraordinary results in the future.",

    "Technology is changing the world rapidly. Learning new skills helps us adapt to challenges and discover new opportunities.",

    "Great things take time and effort. Stay focused on your goals and never stop exploring new ideas and possibilities."
];

const quote = document.getElementById("quote");
const input = document.getElementById("input");

const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const errorsDisplay = document.getElementById("errors");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");

const result = document.getElementById("result");

let timeLeft = 30;
let selectedTime = 30;
let timer = null;
let started = false;
let passage = "";

function loadPassage() {
    passage = passages[Math.floor(Math.random() * passages.length)];

    quote.innerHTML = "";

    passage.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        quote.appendChild(span);
    });
}

function startTest() {
    clearInterval(timer);

    timeLeft = selectedTime;
    started = false;

    input.value = "";
    input.disabled = false;

    result.classList.add("hidden");

    timeDisplay.innerText = timeLeft;
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = "100%";
    errorsDisplay.innerText = 0;

    loadPassage();

    startBtn.disabled = true;
    input.focus();
}

function startTimer() {
    if (started) return;

    started = true;

    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = timeLeft;

        updateStats();

        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

function updateStats() {
    const typedText = input.value;
    const characters = quote.querySelectorAll("span");

    let correct = 0;
    let errors = 0;

    characters.forEach((span, index) => {
        const typedChar = typedText[index];

        span.classList.remove("correct", "incorrect", "current");

        if (typedChar == null) {
            if (index === typedText.length) {
                span.classList.add("current");
            }
        } else if (typedChar === span.innerText) {
            span.classList.add("correct");
            correct++;
        } else {
            span.classList.add("incorrect");
            errors++;
        }
    });

    const elapsedTime = selectedTime - timeLeft;
    const minutes = elapsedTime / 60;

    const wpm = minutes > 0
        ? Math.round((correct / 5) / minutes)
        : 0;

    const totalTyped = typedText.length;
    const accuracy = totalTyped > 0
        ? Math.round((correct / totalTyped) * 100)
        : 100;

    wpmDisplay.innerText = wpm;
    accuracyDisplay.innerText = accuracy + "%";
    errorsDisplay.innerText = errors;
}

function finishTest() {
    clearInterval(timer);

    input.disabled = true;
    startBtn.disabled = false;

    document.getElementById("finalWpm").innerText = wpmDisplay.innerText;

    document.getElementById("finalAccuracy").innerText =
        accuracyDisplay.innerText;

    document.getElementById("finalErrors").innerText =
        errorsDisplay.innerText;

    result.classList.remove("hidden");
}

input.addEventListener("input", () => {
    if (!started && input.value.length > 0) {
        startTimer();
    }

    if (input.value.length > passage.length) {
        input.value = input.value.slice(0, passage.length);
    }

    updateStats();

    if (input.value.length === passage.length) {
        finishTest();
    }
});

startBtn.addEventListener("click", startTest);

restartBtn.addEventListener("click", startTest);

tryAgainBtn.addEventListener("click", startTest);

document.querySelectorAll(".mode").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".mode").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedTime = Number(button.dataset.time);

        startTest();
    });
});

loadPassage();
input.disabled = true;
