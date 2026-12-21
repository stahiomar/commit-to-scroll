const DEFAULT_DOMAINS = ["facebook.com", "x.com", "twitter.com", "instagram.com", "reddit.com", "tiktok.com"];

function lockScreen() {
  window.stop();
  document.documentElement.innerHTML = `
    <div style="
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      height: 100vh; background-color: #0d1117; color: #c9d1d9; font-family: sans-serif;
      text-align: center; margin: 0;
    ">
      <h1 style="font-size: 2.5rem; margin-bottom: 10px;">🚫 Time's Up — Doomscrolling Blocked</h1>
      <p style="font-size: 1.2rem; color: #8b949e;">
        Your scroll window expired. Push another commit to GitHub to unlock!
      </p>
    </div>
  `;
}

function enforceBlocker() {
  chrome.storage.local.get(["blockedDomains"], (data) => {
    const blockedDomains = data.blockedDomains || DEFAULT_DOMAINS;
    const currentHost = window.location.hostname;
    const isBlockedSite = blockedDomains.some(
      (domain) => currentHost === domain || currentHost.endsWith("." + domain)
    );

    if (!isBlockedSite) return;

    chrome.runtime.sendMessage({ action: "checkGitHub" }, (response) => {
      if (!response || !response.unlocked) {
        lockScreen();
      }
    });
  });
}

enforceBlocker();
setInterval(enforceBlocker, 30000);
