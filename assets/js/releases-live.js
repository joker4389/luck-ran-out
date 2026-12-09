// releases-live.js — Tự động đồng bộ phiên bản mới nhất & danh sách phát hành từ GitHub Releases API
(function () {
  var API_URL = "https://api.github.com/repos/joker4389/luck-ran-out/releases?per_page=10";
  var DL_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m6.5 10.5 5.5 5.5 5.5-5.5"/><path d="M4 20h16"/></svg>';
  var HERO_DL_ICON =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m6.5 10.5 5.5 5.5 5.5-5.5"/><path d="M4 20h16"/></svg>';

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtMb(bytes) {
    return (Number(bytes || 0) / (1024 * 1024)).toFixed(1) + " MB";
  }

  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("vi-VN");
  }

  function pickAsset(rel) {
    var assets = Array.isArray(rel.assets) ? rel.assets : [];
    for (var i = 0; i < assets.length; i++) {
      if (/\.exe$/i.test(assets[i].name)) return assets[i];
    }
    for (var j = 0; j < assets.length; j++) {
      if (/\.zip$/i.test(assets[j].name)) return assets[j];
    }
    return assets[0] || null;
  }

  function extractSha256(asset) {
    if (!asset || !asset.digest) return "";
    var m = String(asset.digest).match(/sha256:([a-fA-F0-9]{64})/);
    return m ? m[1].toLowerCase() : "";
  }

  fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (releases) {
      if (!Array.isArray(releases) || releases.length === 0) return;

      var latest = releases[0];
      var latestAsset = pickAsset(latest);
      var latestVer = latest.tag_name || "";
      var latestSize = latestAsset ? fmtMb(latestAsset.size) : "";
      var latestDate = fmtDate(latest.published_at);

      // 1. Update Hero badge, download CTA & meta
      var badgeEl = document.getElementById("hero-latest-badge");
      if (badgeEl && latestVer) {
        badgeEl.innerHTML =
          '<span class="dot" style="background:var(--gold-bright)"></span>Phiên bản mới nhất: ' +
          esc(latestVer);
      }

      var heroBtn = document.getElementById("hero-download-btn");
      if (heroBtn && latestAsset) {
        heroBtn.href = latestAsset.browser_download_url;
        heroBtn.innerHTML =
          HERO_DL_ICON + " Tải " + esc(latestAsset.name) + " (" + esc(latestVer) + ")";
      }

      var heroSize = document.getElementById("hero-latest-size");
      if (heroSize && latestSize) heroSize.textContent = latestSize;

      var heroDate = document.getElementById("hero-latest-date");
      if (heroDate && latestDate) heroDate.textContent = latestDate;

      var statSize = document.getElementById("stat-latest-size");
      if (statSize && latestAsset) {
        statSize.innerHTML =
          (Number(latestAsset.size) / (1024 * 1024)).toFixed(1) + "<em> MB</em>";
      }
      var statVer = document.getElementById("stat-latest-ver");
      if (statVer && latestVer) {
        statVer.textContent = "Dung lượng bản " + latestVer;
      }

      // 2. Render live Releases list
      var listEl = document.querySelector("#releases .rel-list");
      if (!listEl) return;

      listEl.innerHTML = releases
        .map(function (rel, idx) {
          var isLatest = idx === 0;
          var asset = pickAsset(rel);
          var ver = esc(rel.tag_name || "");
          var date = esc(fmtDate(rel.published_at));
          var title = esc(rel.name || "Bản phát hành " + (rel.tag_name || ""));
          var fileName = asset ? esc(asset.name) : "LuckRanOut.exe";
          var sizeStr = asset ? fmtMb(asset.size) : "—";
          var dlCount = asset ? Number(asset.download_count || 0) : 0;
          var dlUrl = asset ? asset.browser_download_url : rel.html_url;
          var sha = extractSha256(asset);

          var shaHtml = sha
            ? '<div class="sha"><span><b>SHA-256</b></span><code>' +
              esc(sha) +
              '</code><button class="copy-btn" type="button" data-copy="' +
              esc(sha) +
              '">Sao chép</button></div>'
            : "";

          return (
            '<article class="rel' +
            (isLatest ? " latest" : "") +
            '">' +
            '<div class="rel-head">' +
            '<span class="rel-ver mono">' +
            ver +
            "</span>" +
            (isLatest ? '<span class="rel-badge">Mới nhất</span>' : "") +
            (date ? '<span class="rel-date">Phát hành ' + date + "</span>" : "") +
            "</div>" +
            '<p class="rel-name">' +
            title +
            "</p>" +
            '<div class="rel-facts">' +
            '<span>File <b class="mono">' +
            fileName +
            "</b></span>" +
            "<span>Dung lượng <b>" +
            esc(sizeStr) +
            "</b></span>" +
            "<span>Lượt tải <b>" +
            dlCount +
            "</b></span>" +
            "</div>" +
            '<div class="rel-actions">' +
            '<a class="btn-dl-sm' +
            (isLatest ? " solid" : "") +
            '" href="' +
            esc(dlUrl) +
            '">' +
            DL_ICON +
            " Tải (" +
            esc(sizeStr) +
            ")</a>" +
            '<a class="rel-link" href="' +
            esc(rel.html_url) +
            '" target="_blank" rel="noopener">Chi tiết bản phát hành</a>' +
            "</div>" +
            shaHtml +
            "</article>"
          );
        })
        .join("");

      var noteEl = document.querySelector("#releases .snapshot-note");
      if (noteEl) {
        noteEl.textContent =
          "Số liệu phiên bản, dung lượng và lượt tải được đồng bộ trực tiếp từ GitHub Releases (" +
          new Date().toLocaleDateString("vi-VN") +
          "). Đối chiếu SHA-256 sau khi tải để chắc chắn file nguyên vẹn.";
      }
    })
    .catch(function () {
      /* Giữ nguyên bản tĩnh fallback trong HTML nếu không gọi được GitHub API */
    });
})();
