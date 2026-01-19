window.App = window.App || {};

(function(){
  const body = document.getElementById("historyBody");
  const timerEl = document.getElementById("timer");

  App.History = {
    clear(){
      body.innerHTML = "";
      App.State.moveCount = 0;
    },

    add(stepLabel){
      App.State.moveCount++;
      const tr = document.createElement("tr");
      tr.className = "border-t border-slate-100";
      tr.innerHTML = `
        <td class="px-4 py-2">${App.State.moveCount}</td>
        <td class="px-4 py-2">${stepLabel}</td>
        <td class="px-4 py-2">${timerEl.textContent}</td>
      `;
      body.appendChild(tr);
    }
  };
})();
