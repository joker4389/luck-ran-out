// releases-live.js — Tự động đồng bộ phiên bản mới nhất & đa nền tảng từ GitHub Releases API
(function () {
  var API_URL = "https://api.github.com/repos/joker4389/luck-ran-out/releases?per_page=30";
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

  function categorizeAssets(rel) {
    var assets = Array.isArray(rel.assets) ? rel.assets : [];
    var out = { win: null, macArm: null, macIntel: null, linux: null, totalDownloads: 0 };
    for (var i = 0; i < assets.length; i++) {
      var a = assets[i];
      var name = String(a.name || "");
      out.totalDownloads += Number(a.download_count || 0);
      if (/\.exe$/i.test(name) && !out.win) out.win = a;
      else if (/\.dmg$/i.test(name)) {
        if (/(apple-silicon|aarch64|arm64)/i.test(name)) out.macArm = a;
        else if (/(intel|x64|x86_64)/i.test(name)) out.macIntel = a;
        else if (!out.macArm) out.macArm = a;
      } else if (/\.appimage$/i.test(name) && !out.linux) {
        out.linux = a;
      }
    }
    if (!out.win && assets.length > 0) out.win = assets[0];
    return out;
  }

  function extractSha256(asset) {
    if (!asset || !asset.digest) return "";
    var m = String(asset.digest).match(/sha256:([a-fA-F0-9]{64})/);
    return m ? m[1].toLowerCase() : "";
  }

  function updateLink(id, asset, labelPrefix) {
    var el = document.getElementById(id);
    if (!el || !asset) return;
    el.href = asset.browser_download_url;
    el.textContent = labelPrefix + " (" + fmtMb(asset.size) + ")";
    el.style.display = "";
  }

  fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (releases) {
      if (!Array.isArray(releases) || releases.length === 0) return;

      var latest = releases[0];
      var latestAssets = categorizeAssets(latest);
      var latestAsset = latestAssets.win;
      var latestVer = latest.tag_name || "";
      var latestSize = latestAsset ? fmtMb(latestAsset.size) : "";
      var latestDate = fmtDate(latest.published_at);

      // Sum downloads across all releases & all platforms
      var totalAllDownloads = 0;
      for (var rIdx = 0; rIdx < releases.length; rIdx++) {
        var relAssets = Array.isArray(releases[rIdx].assets)
          ? releases[rIdx].assets
          : [];
        for (var aIdx = 0; aIdx < relAssets.length; aIdx++) {
          totalAllDownloads += Number(relAssets[aIdx].download_count || 0);
        }
      }

      var statDlEl = document.getElementById("stat-total-downloads");
      if (statDlEl) {
        statDlEl.textContent = totalAllDownloads.toLocaleString("vi-VN");
      }
      var heroDlCountEl = document.getElementById("hero-total-downloads");
      if (heroDlCountEl) {
        heroDlCountEl.textContent =
          totalAllDownloads.toLocaleString("vi-VN") + " lượt";
      }

      // 1. Update Hero badge, download CTA & multi-platform links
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
          HERO_DL_ICON + " Tải Windows " + esc(latestAsset.name) + " (" + esc(latestVer) + ")";
      }

      updateLink("hero-dl-mac-arm", latestAssets.macArm, "macOS Chip M (.dmg)");
      updateLink("hero-dl-mac-intel", latestAssets.macIntel, "macOS Intel (.dmg)");
      updateLink("hero-dl-linux", latestAssets.linux, "Linux (.AppImage)");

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
        statVer.textContent = "Bản Windows " + latestVer + " siêu gọn";
      }

      // 2. Render ONLY the single latest release
      var listEl = document.querySelector("#releases .rel-list");
      if (!listEl) return;

      listEl.innerHTML = releases
        .slice(0, 1)
        .map(function (rel, idx) {
          var isLatest = idx === 0;
          var cat = categorizeAssets(rel);
          var asset = cat.win;
          var ver = esc(rel.tag_name || "");
          var date = esc(fmtDate(rel.published_at));
          var title = esc(rel.name || "Bản phát hành " + (rel.tag_name || ""));
          var fileName = asset ? esc(asset.name) : "LuckRanOut.exe";
          var sizeStr = asset ? fmtMb(asset.size) : "—";
          var dlCount = cat.totalDownloads;
          var dlUrl = asset ? asset.browser_download_url : rel.html_url;
          var sha = extractSha256(asset);

          var shaHtml = sha
            ? '<div class="sha"><span><b>SHA-256 (Win)</b></span><code>' +
              esc(sha) +
              '</code><button class="copy-btn" type="button" data-copy="' +
              esc(sha) +
              '">Sao chép</button></div>'
            : "";

          var extraButtons = "";
          if (cat.macArm) {
            extraButtons +=
              '<a class="btn-dl-sm" href="' +
              esc(cat.macArm.browser_download_url) +
              '">' +
              DL_ICON +
              " macOS M (" +
              esc(fmtMb(cat.macArm.size)) +
              ")</a>";
          }
          if (cat.macIntel) {
            extraButtons +=
              '<a class="btn-dl-sm" href="' +
              esc(cat.macIntel.browser_download_url) +
              '">' +
              DL_ICON +
              " macOS Intel (" +
              esc(fmtMb(cat.macIntel.size)) +
              ")</a>";
          }
          if (cat.linux) {
            extraButtons +=
              '<a class="btn-dl-sm" href="' +
              esc(cat.linux.browser_download_url) +
              '">' +
              DL_ICON +
              " Linux (" +
              esc(fmtMb(cat.linux.size)) +
              ")</a>";
          }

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
            '<span>File chính <b class="mono">' +
            fileName +
            "</b></span>" +
            "<span>Dung lượng Win <b>" +
            esc(sizeStr) +
            "</b></span>" +
            "<span>Tổng lượt tải <b>" +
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
            " Windows (" +
            esc(sizeStr) +
            ")</a>" +
            extraButtons +
            "</div>" +
            shaHtml +
            "</article>"
          );
        })
        .join("");

      var noteEl = document.querySelector("#releases .snapshot-note");
      if (noteEl) {
        noteEl.textContent =
          "Số liệu phiên bản, dung lượng và nút tải đa nền tảng được đồng bộ trực tiếp từ GitHub Releases (" +
          new Date().toLocaleDateString("vi-VN") +
          "). Đối chiếu SHA-256 sau khi tải để chắc chắn file nguyên vẹn.";
      }
    })
    .catch(function () {
      /* Giữ nguyên bản tĩnh fallback trong HTML nếu không gọi được GitHub API */
    });
})();
