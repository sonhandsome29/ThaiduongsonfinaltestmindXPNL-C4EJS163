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

  function moveSilently(dir){
    if (!canMove(dir)) return;
    const s = App.State;
    let t = s.blankIndex;

    if (dir === "L") t = s.blankIndex - 1;
    if (dir === "R") t = s.blankIndex + 1;
    if (dir === "U") t = s.blankIndex - COLS;
    if (dir === "D") t = s.blankIndex + COLS;

    App.Utils.swap(s.board, s.blankIndex, t);
    s.blankIndex = t;
  }

  App.Shuffle = {
    run(steps){
      const opposite = { L:"R", R:"L", U:"D", D:"U" };
      let last = null;

      for (let i=0;i<steps;i++){
        const dirs = ["L","R","U","D"].filter(canMove);
        const filtered = dirs.filter(d => d !== opposite[last]);
        const choices = filtered.length ? filtered : dirs;
        const pick = choices[Math.floor(Math.random()*choices.length)];
        moveSilently(pick);
        last = pick;
      }
    }
  };
})();
