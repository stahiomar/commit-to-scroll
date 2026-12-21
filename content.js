const blockedDomains = [
  "x.com",
  "twitter.com",
  "reddit.com",
  "instagram.com",
  "facebook.com",
  "tiktok.com"
];

const currentHost = window.location.hostname;
const isBlockedSite = blockedDomains.some(
  (domain) => currentHost === domain || currentHost.endsWith("." + domain)
);

if (isBlockedSite) {
  chrome.runtime.sendMessage({ action: "checkGitHub" }, (response) => {
    if (!response || !response.unlocked) {
      window.stop();

      document.documentElement.innerHTML = `
        <div style="
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          height: 100vh; background-color: #0d1117; color: #c9d1d9; font-family: sans-serif;
          text-align: center; margin: 0;
        ">
          <h1 style="font-size: 2.5rem; margin-bottom: 10px;">🚫 Doomscrolling Blocked</h1>
          <p style="font-size: 1.2rem; color: #8b949e;">
            Push at least one commit to GitHub today to unlock your feed.
          </p>
        </div>
      `;
    }
  });
}
