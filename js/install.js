(function () {
  // do not show inside the installed app
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  if (standalone) return;

  // register the service worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }

  // do not nag: hide for 7 days after "Not now"
  const KEY = "install_dismissed_at";
  const dismissed = Number(localStorage.getItem(KEY) || 0);
  if (Date.now() - dismissed < 7 * 24 * 60 * 60 * 1000) return;

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let deferred = null;

  function build(iosMode) {
    const wrap = document.createElement("div");
    wrap.className = "ins-overlay";
    wrap.innerHTML = `
      <div class="ins-box">
        <img src="images/icon-192.png" alt="InvestPro" width="64" height="64">
        <h3>Install InvestPro</h3>
        <p class="ins-text"></p>
        <button type="button" class="ins-btn" id="insInstall"></button>
        <button type="button" class="ins-later" id="insLater">Not now</button>
      </div>`;
    document.body.appendChild(wrap);

    const text = wrap.querySelector(".ins-text");
    const btn = wrap.querySelector("#insInstall");

    if (iosMode) {
      text.textContent =
        "Tap the Share button in Safari, then choose \"Add to Home Screen\".";
      btn.textContent = "Got it";
      btn.addEventListener("click", close);
    } else {
      text.textContent =
        "Add InvestPro to your home screen for quick access, like an app.";
      btn.textContent = "Install";
      btn.addEventListener("click", async () => {
        if (!deferred) return close();
        deferred.prompt();
        await deferred.userChoice;
        deferred = null;
        close();
      });
    }
    wrap.querySelector("#insLater").addEventListener("click", () => {
      localStorage.setItem(KEY, String(Date.now()));
      close();
    });

    function close() { wrap.remove(); }
    setTimeout(() => wrap.classList.add("open"), 50);
  }

  // Android / Chrome
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    setTimeout(() => build(false), 3000);   // wait 3 seconds before asking
  });

  // iPhone / iPad (Safari)
  if (isIOS) setTimeout(() => build(true), 3000);

  window.addEventListener("appinstalled", () => {
    document.querySelector(".ins-overlay")?.remove();
  });
})();