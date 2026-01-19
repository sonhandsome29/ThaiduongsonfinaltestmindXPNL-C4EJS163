window.App = window.App || {};

(function(){
  const { ROWS, COLS, BLANK } = App.CONFIG;
  const TOTAL = ROWS * COLS;

  const State = {
    TOTAL,
    board: [],
    blankIndex: TOTAL - 1,
    active: false,
    moveCount: 0
  };

  State.solvedBoard = function(){
    const arr = [];
    for (let i = 1; i <= TOTAL - 1; i++) arr.push(i);
    arr.push(BLANK);
    return arr;
  };

  State.resetSolved = function(){
    State.board = State.solvedBoard();
    State.blankIndex = TOTAL - 1;
    State.active = false;
    State.moveCount = 0;
  };

  State.resetSolved();
  App.State = State;
})();
