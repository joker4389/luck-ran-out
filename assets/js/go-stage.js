// go-stage.js — Animated 19x19 Go board in hero + full-page Go background stones & ripples
(function () {
  // 1. Hero 19x19 Go board: 9 hoshi points + 40 sample moves staggered at 0.18s
  const board = document.querySelector(".go-board");
  if (board) {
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
  }

  // 2. Full-page floating Go stones & emerald ripples
  const bg = document.querySelector(".go-bg");
  if (bg) {
    const stoneCount = window.innerWidth < 768 ? 9 : 18;
    for (let i = 0; i < stoneCount; i++) {
      const s = document.createElement("span");
      s.className = "bg-stone " + (i % 2 ? "white" : "black");
      const size = 26 + Math.random() * 54;
      s.style.width = s.style.height = size + "px";
      s.style.left = Math.random() * 96 + "%";
      s.style.top = Math.random() * 94 + "%";
      s.style.animationDuration = 14 + Math.random() * 16 + "s";
      s.style.animationDelay = -Math.random() * 20 + "s";
      bg.appendChild(s);
    }

    for (let i = 0; i < 4; i++) {
      const r = document.createElement("span");
      r.className = "bg-ripple";
      const size = 180 + Math.random() * 160;
      r.style.width = r.style.height = size + "px";
      r.style.left = Math.random() * 85 + "%";
      r.style.top = Math.random() * 85 + "%";
      r.style.animationDelay = i * 1.8 + "s";
      bg.appendChild(r);
    }
  }
})();
