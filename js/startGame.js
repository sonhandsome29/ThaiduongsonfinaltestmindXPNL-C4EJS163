window.App = window.App || {};

(function(){
  const btnStart = document.getElementById("btnStart");

  function resetRoundUI(){
    App.Timer.reset();
    App.History.clear();
    App.Win.hide();
  }

  function startGame(){
    // reset về solved rồi trộn 100
    App.State.board = App.State.solvedBoard();
    App.State.blankIndex = App.State.TOTAL - 1;

    App.Shuffle.run(App.CONFIG.SHUFFLE_STEPS);

    App.State.active = true;
    btnStart.textContent = "Kết thúc";

    resetRoundUI();
    App.Render.renderBoard();
    App.Timer.start();
  }

  function endGame(){
    App.State.active = false;
    btnStart.textContent = "Bắt đầu";

    App.Timer.stop();

    // đưa về solved cho giống demo
    App.State.resetSolved();
    resetRoundUI();
    App.Render.renderBoard();
  }

  App.StartGame = {
    bind(){
      btnStart.addEventListener("click", () => {
        if (btnStart.textContent.trim() === "Bắt đầu") startGame();
        else endGame();
      });
    }
  };
})();
