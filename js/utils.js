window.App = window.App || {};

App.Utils = {
  formatTime(ms){
    const sec = Math.floor(ms / 1000);
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  },
  swap(arr, i, j){
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  },
  tileColor(num){
    const list = App.CONFIG.COLORS;
    const idx = (num - 1) % list.length;
    return list[idx];
  }
};
