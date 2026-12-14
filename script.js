const MODES = {
  focus: {
    duration: 25 * 60,
    statusText: 'กำลังโฟกัส! อ่านหนังสือเพื่อสะสมพลัง...'
  },
  break: {
    duration: 5 * 60,
    statusText: 'พักผ่อนเติมพลัง MP สักครู่...'
  }
};

let currentMode = 'focus';
let timeLeft = MODES.focus.duration;
let timerInterval = null;
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');
const timerStatus = document.getElementById('timer-status');
const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnReset = document.getElementById('btn-reset');
const modeButtons = document.querySelectorAll('.mode-btn');

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateDisplay() {
  const formatted = formatTime(timeLeft);
  timerDisplay.textContent = formatted;
  document.title = `${formatted} - Study Quest`;
}

function switchMode(mode) {
  pauseTimer();
  currentMode = mode;
  timeLeft = MODES[mode].duration;

  modeButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  timerStatus.textContent =
    mode === 'focus'
      ? 'พร้อมเริ่มภารกิจอ่านหนังสือหรือยัง?'
      : 'พร้อมพักเบรก 5 นาทีหรือยัง?';

  updateDisplay();
}

function startTimer() {
  if (isRunning) return;

  isRunning = true;
  btnStart.disabled = true;
  btnPause.disabled = false;
  timerStatus.textContent = MODES[currentMode].statusText;

  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      completeSession();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  btnStart.disabled = false;
  btnPause.disabled = true;
  if (timeLeft > 0) {
    timerStatus.textContent = 'หยุดเวลาชั่วคราว (Paused)';
  }
}

function resetTimer() {
  pauseTimer();
  timeLeft = MODES[currentMode].duration;
  timerStatus.textContent = 'รีเซ็ตเวลาเรียบร้อย พร้อมลุยใหม่!';
  updateDisplay();
}

function completeSession() {
  pauseTimer();
  timerStatus.textContent =
    currentMode === 'focus'
      ? '🎉 สำเร็จภารกิจ Focus! (เตรียมรับ EXP ในอัปเดตถัดไป)'
      : '☕ หมดเวลาพักแล้ว กลับไปลุยต่อกันเลย!';
  alert(
    currentMode === 'focus'
      ? 'ยินดีด้วย! คุณโฟกัสครบ 25 นาทีแล้ว'
      : 'หมดเวลาพักเบรกแล้ว!'
  );
  resetTimer();
}

btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

updateDisplay();