class PomodoroTimer {
  constructor(totalSeconds, onTick, onComplete) {
    this.totalSeconds = totalSeconds;
    this.remainingSeconds = totalSeconds;
    this.onTick = onTick;
    this.onComplete = onComplete;
    this.intervalId = null;
    this.state = 'idle';
  }

  start() {
    if (this.state === 'running') {
      return;
    }

    if (this.remainingSeconds <= 0) {
      this.reset();
    }

    this.state = 'running';
    this.onTick(this.getTime(), this.getProgressRate(), this.state);

    this.intervalId = window.setInterval(() => {
      this.remainingSeconds -= 1;
      if (this.remainingSeconds <= 0) {
        this.remainingSeconds = 0;
        this.stop();
        this.state = 'completed';
        this.onTick(this.getTime(), this.getProgressRate(), this.state);
        this.onComplete();
        return;
      }

      this.onTick(this.getTime(), this.getProgressRate(), this.state);
    }, 1000);
  }

  stop() {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  reset() {
    this.stop();
    this.remainingSeconds = this.totalSeconds;
    this.state = 'idle';
    this.onTick(this.getTime(), this.getProgressRate(), this.state);
  }

  getTime() {
    const minutes = Math.floor(this.remainingSeconds / 60);
    const seconds = this.remainingSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  }

  getProgressRate() {
    return 1 - this.remainingSeconds / this.totalSeconds;
  }
}

window.PomodoroTimer = PomodoroTimer;
