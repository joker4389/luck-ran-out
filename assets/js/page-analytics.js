// page-analytics.js — Thống kê số người đang truy cập trực tuyến (Supabase Realtime Presence)
(async function () {
  var SUPABASE_URL = "https://uslwghyhagtalymiwecf.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_gZAbxfQLE_U2CzBVxRrIpg_fUP0UvBK";

  function updateOnlineUi(count) {
    var safe = Math.max(1, Number(count) || 1);
    var heroCount = document.getElementById("live-online-count");
    if (heroCount) heroCount.textContent = String(safe);
    var statOnline = document.getElementById("stat-online-now");
    if (statOnline) statOnline.textContent = String(safe);
  }

  try {
    var mod = await import("https://esm.sh/@supabase/supabase-js@2");
    if (!mod || !mod.createClient) return;

    var client = mod.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    var visitorKey =
      "v_" +
      Math.random().toString(36).slice(2, 10) +
      "_" +
      Date.now().toString(36);

    var channel = client.channel("lro_landing_online", {
      config: { presence: { key: visitorKey } },
    });

    channel
      .on("presence", { event: "sync" }, function () {
        var state = channel.presenceState();
        var onlineCount = Object.keys(state || {}).length;
        updateOnlineUi(onlineCount);
      })
      .subscribe(async function (status) {
        if (status === "SUBSCRIBED") {
          await channel.track({ online_at: new Date().toISOString() });
        }
      });

    window.addEventListener("beforeunload", function () {
      try {
        channel.untrack();
      } catch (_) {
        /* ignore */
      }
    });
  } catch (_) {
    updateOnlineUi(1);
  }
})();
