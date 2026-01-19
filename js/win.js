window.App = window.App || {};

(function(){
  const banner = document.getElementById("winBanner");
  const btnStart = document.getElementById("btnStart");

  App.Win = {
    hide(){ banner.classList.add("hidden"); },
    show(){ banner.classList.remove("hidden"); },

    isWin(){
      const s = App.State;
      for (let i=0;i<s.TOTAL-1;i++){
        if (s.board[i] !== i+1) return false;
      }
      return s.board[s.TOTAL-1] === App.CONFIG.BLANK;
    },

    check(){
      if (!App.State.active) return;
      if (App.Win.isWin()){
        App.State.active = false;
        App.Timer.stop();
        App.Win.show();
        btnStart.textContent = "Bắt đầu";
        alert("YOU WIN!");
      }
    }
  };
})();
