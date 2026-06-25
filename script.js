const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCount = 1;

function updateDisplay() {
    const time = Date.now() - startTime + elapsedTime;

    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    display.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(milliseconds).padStart(2, "0")}`;
}

function startPause() {
    if (!running) {
        startTime = Date.now();

        timerInterval = setInterval(updateDisplay, 10);

        startPauseBtn.textContent = "Pause";
        startPauseBtn.style.background = "#ffc107";
        startPauseBtn.style.color = "#000";

        running = true;
    } else {
        clearInterval(timerInterval);

        elapsedTime += Date.now() - startTime;

        startPauseBtn.textContent = "Start";
        startPauseBtn.style.background = "#28a745";
        startPauseBtn.style.color = "#fff";

        running = false;
    }
}

function reset() {
    clearInterval(timerInterval);

    startTime = 0;
    elapsedTime = 0;
    running = false;
    lapCount = 1;

    display.textContent = "00:00:00.00";
    lapsList.innerHTML = "";

    startPauseBtn.textContent = "Start";
    startPauseBtn.style.background = "#28a745";
    startPauseBtn.style.color = "#fff";
}

function addLap() {
    if (!running) return;

    const lap = document.createElement("li");
    lap.textContent = `Lap ${lapCount}: ${display.textContent}`;

    lapsList.prepend(lap);
    lapCount++;
}

startPauseBtn.addEventListener("click", startPause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", addLap);