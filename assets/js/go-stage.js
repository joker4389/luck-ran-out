// go-stage.js — Authentic 19x19 Go board move sequence in the hero
(function () {
  const board = document.querySelector(".go-board");
  if (!board) return;

  const hoshi = [3, 9, 15];
  hoshi.forEach((hx) => {
    hoshi.forEach((hy) => {
      const dot = document.createElement("span");
      dot.className = "go-hoshi";
      dot.style.left = (hx / 18) * 100 + "%";
      dot.style.top = (hy / 18) * 100 + "%";
      board.appendChild(dot);
    });
  });

  const moves = [
    [3, 3], [15, 15], [15, 3], [3, 15], [9, 9], [5, 3], [13, 15], [3, 9],
    [15, 9], [9, 3], [9, 15], [5, 5], [13, 13], [13, 5], [5, 13], [7, 9],
    [11, 9], [9, 7], [9, 11], [6, 6], [12, 12], [12, 6], [6, 12], [4, 10],
    [14, 8], [8, 4], [10, 14], [7, 7], [11, 11], [11, 7], [7, 11], [5, 9],
    [13, 9], [9, 5], [9, 13], [6, 10], [12, 8], [8, 12], [10, 6], [10, 10]
  ];

  moves.forEach(([x, y], i) => {
    const s = document.createElement("span");
    s.className = "go-stone " + (i % 2 ? "white" : "black");
    if (i === moves.length - 1) s.classList.add("last");
    s.style.left = (x / 18) * 100 + "%";
    s.style.top = (y / 18) * 100 + "%";
    s.style.animationDelay = i * 0.18 + "s";
    board.appendChild(s);
  });
})();
