//referencia saida de dados
const milliSecondsRef = document.getElementById("milliSeconds");
const secondsRef = document.getElementById("seconds");
const minutesRef = document.getElementById("minutes");

//referencia aos botões
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");

//variaveis globais
let milliSeconds = 0;
let seconds = 0;
let minutes = 0;
let paused = null;

//atribuição das funções
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pausedTimer);
resetBtn.addEventListener("click", resetTimer);
resumeBtn.addEventListener("click", startTimer);

//funções botões
function startTimer() {
  if (paused != null) {
    return;
  }
  paused = setInterval(() => {
    milliSeconds += 10;
    if (milliSeconds === 1000) {
      milliSeconds = 0;
      seconds++;
      if (seconds === 60) {
        minutes++;
        seconds = 0;
      }
    }
    atualizarTimer();
    pauseTimerDisplay();
  }, 10);
}

function pausedTimer() {
  clearInterval(paused);
  paused = null;
  resumeTimerDisplay();
}

function resetTimer() {
  clearInterval(paused);
  paused = null;
  milliSeconds = 0;
  seconds = 0;
  minutes = 0;
  atualizarTimer();
  startTimerDisplay();
}

//funções de display dos botões
function pauseTimerDisplay() {
  if (paused != null) {
    startBtn.style.display = "none";
    resumeBtn.style.display = "none";
    pauseBtn.style.display = "block";
  }
}
function resumeTimerDisplay() {
  pauseBtn.style.display = "none";
  resumeBtn.style.display = "block";
  pauseTimerDisplay();
}

function startTimerDisplay() {
  startBtn.style.display = "block";
  resumeBtn.style.display = "none";
  pauseBtn.style.display = "none";
}

//Funções auxiliares
function atualizarTimer() {
  milliSecondsRef.textContent = formatMilliseconds(milliSeconds);
  secondsRef.textContent = formatTime(seconds);
  minutesRef.textContent = formatTime(minutes);
}

function formatTime(time) {
  return time < 10 ? `0${time}` : time;
}

function formatMilliseconds(time) {
  return time < 100 ? `0${time}` : time;
}
