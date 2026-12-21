const DEFAULT_DOMAINS = ["facebook.com", "x.com", "instagram.com", "reddit.com", "tiktok.com"];

function updateStrictUI(strictUntil) {
  const now = Date.now();
  const isStrict = strictUntil && now < strictUntil;
  const fieldset = document.getElementById("settingsFieldset");
  const strictBox = document.getElementById("strictBox");
  const strictBanner = document.getElementById("strictBanner");

  if (isStrict) {
    fieldset.disabled = true;
    strictBox.style.display = "none";
    const minsLeft = Math.ceil((strictUntil - now) / 60000);
    const hrs = Math.floor(minsLeft / 60);
    const mins = minsLeft % 60;
    strictBanner.style.display = "block";
    strictBanner.textContent = `Strict Mode Active: ${hrs}h ${mins}m remaining`;
  } else {
    fieldset.disabled = false;
    strictBox.style.display = "block";
    strictBanner.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(
    ["githubUser", "githubToken", "scrollMinutes", "blockedDomains", "strictUntil"],
    (data) => {
      if (data.githubUser) document.getElementById("username").value = data.githubUser;
      if (data.githubToken) document.getElementById("token").value = data.githubToken;
      document.getElementById("scrollMinutes").value = data.scrollMinutes || 15;

      const activeDomains = data.blockedDomains || DEFAULT_DOMAINS;
      document.querySelectorAll('.platforms input[type="checkbox"]').forEach((box) => {
        box.checked = activeDomains.includes(box.value);
      });

      updateStrictUI(data.strictUntil);
    }
  );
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

document.getElementById("activateStrict").addEventListener("click", () => {
  const hours = parseFloat(document.getElementById("strictHours").value);
  if (!hours || hours <= 0) return;

  const confirmed = confirm(
    `Are you sure you want to lock your settings and block extension removal for ${hours} hour(s)?\n\nYou will NOT be able to undo this until the timer ends.`
  );
  if (!confirmed) return;

  // Save current settings first so they don't get stuck empty
  document.getElementById("save").click();

  const strictUntil = Date.now() + hours * 60 * 60 * 1000;
  chrome.storage.local.set({ strictUntil }, () => {
    updateStrictUI(strictUntil);
  });
});
