window.App = window.App || {};

(function(){
  const { ROWS, COLS } = App.CONFIG;

  function canMove(dir){
    const b = App.State.blankIndex;
    const r = Math.floor(b / COLS);
    const c = b % COLS;

    if (dir === "L") return c > 0;
    if (dir === "R") return c < COLS - 1;
    if (dir === "U") return r > 0;
    if (dir === "D") return r < ROWS - 1;
    return false;
  }

  function move(dir){
    if (!App.State.active) return false;
    if (!canMove(dir)) return false; 

    const s = App.State;
    let t = s.blankIndex;

    if (dir === "L") t = s.blankIndex - 1;
    if (dir === "R") t = s.blankIndex + 1;
    if (dir === "U") t = s.blankIndex - COLS;
    if (dir === "D") t = s.blankIndex + COLS;

    App.Utils.swap(s.board, s.blankIndex, t);
    s.blankIndex = t;

    App.Render.renderBoard();
    return true;
  }

  function handleKey(e){
    if (!App.State.active) return;

    let dir = null;
    let label = "";

    const k = e.key;

    if (k === "a" || k === "A") { dir="L"; label="A (←)"; }
    if (k === "d" || k === "D") { dir="R"; label="D (→)"; }
    if (k === "w" || k === "W") { dir="U"; label="W (↑)"; }
    if (k === "s" || k === "S") { dir="D"; label="S (↓)"; }

    if (k === "ArrowLeft")  { dir="L"; label="←"; e.preventDefault(); }
    if (k === "ArrowRight") { dir="R"; label="→"; e.preventDefault(); }
    if (k === "ArrowUp")    { dir="U"; label="↑"; e.preventDefault(); }
    if (k === "ArrowDown")  { dir="D"; label="↓"; e.preventDefault(); }

    if (!dir) return;

    const moved = move(dir);
    if (moved) {
      App.History.add(label);   
      App.Win.check();          
    }
  }

  App.Movement = {
    bind(){
      document.addEventListener("keydown", handleKey);
    }
  };
})();
