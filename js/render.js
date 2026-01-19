window.App = window.App || {};

(function(){
  const boardEl = document.getElementById("board");

  App.Render = {
    renderBoard(){
      const { BLANK } = App.CONFIG;
      const { board } = App.State;

      boardEl.innerHTML = "";
      board.forEach((val) => {
        const btn = document.createElement("div");
        btn.className = "tile";

        if (val === BLANK) {
          btn.classList.add("blank", "bg-black", "text-cyan-500");
          btn.textContent = "";
        } else {
          const c = App.Utils.tileColor(val);
          btn.classList.add(c.bg, c.text);
          btn.textContent = String(val);
        }

        boardEl.appendChild(btn);
      });
    }
  };
})();
