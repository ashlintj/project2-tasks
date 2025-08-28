let clockInterval;
let running = true;
let is24Hour = true;
const clockEl = document.getElementById("clock");
const startStopBtn = document.getElementById("startStopBtn");
const toggleFormatBtn = document.getElementById("toggleFormatBtn");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const timerDisplay = document.getElementById("timerDisplay");
const startTimerBtn = document.getElementById("startTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");
const beepSound = document.getElementById("beepSound");
let timerInterval;
function formatTime(date) {
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  if (!is24Hour) {
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)} ${ampm}`;
  }
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(num) {
  return num.toString().padStart(2, "0");
}
function updateClock() {
  const now = new Date();
  clockEl.textContent = formatTime(now);
  clockEl.classList.add("tick");
  setTimeout(() => clockEl.classList.remove("tick"), 200);
}
function startClock() {
  updateClock();
  clockInterval = setInterval(updateClock, 1000);
}
startClock();
startStopBtn.addEventListener("click", () => {
  if (running) {
    clearInterval(clockInterval);
    startStopBtn.textContent = "Start";
  } else {
    startClock();
    startStopBtn.textContent = "Stop";
  }
  running = !running;
});
toggleFormatBtn.addEventListener("click", () => {
  is24Hour = !is24Hour;
  toggleFormatBtn.textContent = is24Hour ? "Switch to 12h" : "Switch to 24h";
  updateClock();
});

function startTimer() {
  let totalSeconds =
    parseInt(minutesInput.value || 0) * 60 +
    parseInt(secondsInput.value || 0);

  if (totalSeconds <= 0) return;

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      beepSound.play();
      return;
    }
    totalSeconds--;
    let min = Math.floor(totalSeconds / 60);
    let sec = totalSeconds % 60;
    timerDisplay.textContent = `${pad(min)}:${pad(sec)}`;
  }, 1000);
}

startTimerBtn.addEventListener("click", startTimer);

resetTimerBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerDisplay.textContent = "00:00";
  minutesInput.value = "";
  secondsInput.value = "";
});
