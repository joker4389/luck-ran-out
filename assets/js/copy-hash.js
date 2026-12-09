// copy-hash.js — "Sao chép" buttons for the SHA-256 checksums (supports dynamic releases)
(function () {
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest(".copy-btn[data-copy]") : null;
    if (!btn) return;
    var text = btn.getAttribute("data-copy");
    if (!text) return;

    function done() {
      var old = btn.textContent;
      btn.textContent = "Đã chép ✓";
      btn.classList.add("done");
      setTimeout(function () {
        btn.textContent = old;
        btn.classList.remove("done");
      }, 1800);
    }

    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (err) {
        /* clipboard unavailable */
      }
      document.body.removeChild(ta);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  });
})();
