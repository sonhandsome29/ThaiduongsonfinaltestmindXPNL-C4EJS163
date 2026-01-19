window.App = window.App || {};

(function(){
  const timerEl = document.getElementById("timer");

  let interval = null;
  let startMs = 0;

  App.Timer = {
    reset(){
      timerEl.textContent = "00:00";
    },

    start(){
      App.Timer.stop();
      startMs = Date.now();
      App.Timer.reset();

      interval = setInterval(() => {
        const elapsed = Date.now() - startMs;
        timerEl.textContent = App.Utils.formatTime(elapsed);
      }, 1000);
    },

    stop(){
      if (interval) clearInterval(interval);
      interval = null;
    }
  };
})();
