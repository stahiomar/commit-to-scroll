const DEFAULT_DOMAINS = ["facebook.com", "x.com", "instagram.com", "reddit.com", "tiktok.com"];

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["githubUser", "githubToken", "scrollMinutes", "blockedDomains"], (data) => {
    if (data.githubUser) document.getElementById("username").value = data.githubUser;
    if (data.githubToken) document.getElementById("token").value = data.githubToken;
    document.getElementById("scrollMinutes").value = data.scrollMinutes || 15;

    const activeDomains = data.blockedDomains || DEFAULT_DOMAINS;
    document.querySelectorAll('.platforms input[type="checkbox"]').forEach((box) => {
      box.checked = activeDomains.includes(box.value);
    });
  });
});

document.getElementById("save").addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const token = document.getElementById("token").value.trim();
  const scrollMinutes = parseInt(document.getElementById("scrollMinutes").value, 10) || 15;

  const blockedDomains = [];
  document.querySelectorAll('.platforms input[type="checkbox"]:checked').forEach((box) => {
    blockedDomains.push(box.value);
    if (box.value === "x.com") blockedDomains.push("twitter.com");
  });

  chrome.storage.local.set({ githubUser: username, githubToken: token, scrollMinutes, blockedDomains }, () => {
    chrome.runtime.sendMessage({ action: "checkGitHub" }, (response) => {
      const statusEl = document.getElementById("status");
      if (response && response.unlocked) {
        statusEl.style.color = "green";
        statusEl.textContent = `Unlocked! ${response.minutesLeft} min left.`;
      } else {
        statusEl.style.color = "#cf222e";
        statusEl.textContent = "Locked! Push a commit to unlock.";
      }
    });
  });
});
