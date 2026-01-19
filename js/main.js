window.App = window.App || {};

(function () {

  App.Render.renderBoard(); 
  App.Win.hide();
  App.Timer.reset();
  App.History.clear();

  App.Movement.bind();
  App.StartGame.bind();
})();
