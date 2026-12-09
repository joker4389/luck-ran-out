// games-filter.js — filter chips for the games grid (all / pvp / learn)
(function () {
  var chips = document.querySelectorAll(".chip[data-filter]");
  var games = document.querySelectorAll("#games-grid .game");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var mode = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      games.forEach(function (g) {
        var modes = (g.getAttribute("data-modes") || "").split(" ");
        g.hidden = !(mode === "all" || modes.indexOf(mode) !== -1);
      });
    });
  });
})();
