document.addEventListener('DOMContentLoaded', () => {
  const statusLabel = document.querySelector('.status-label');
  const timerValue = document.querySelector('.timer-value');
  const timerFill = document.querySelector('.timer-fill');
  const startButton = document.querySelector('.primary-button');
  const resetButton = document.querySelector('.secondary-button');

  if (!statusLabel || !timerValue || !timerFill || !startButton || !resetButton) {
    return;
  }

  const timer = new PomodoroTimer(
    25 * 60,
    (formattedTime, progressRate, state) => {
      timerValue.textContent = formattedTime;
      const angle = progressRate * 360;
      timerFill.style.background = `conic-gradient(#647dff ${angle}deg, rgba(100, 125, 255, 0.16) ${angle}deg 360deg)`;
      statusLabel.textContent = state === 'running' ? '作業中' : state === 'completed' ? '完了' : '開始待ち';
      startButton.disabled = state === 'running';
      startButton.textContent = state === 'completed' ? '再開' : '開始';
    },
    () => {
      statusLabel.textContent = '完了';
      startButton.disabled = false;
      startButton.textContent = '再開';
    }
  );

  timer.reset();

  startButton.addEventListener('click', () => {
    timer.start();
  });

  resetButton.addEventListener('click', () => {
    timer.reset();
  });
});
