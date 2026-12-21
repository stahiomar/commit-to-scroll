document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["githubUser"], (data) => {
    if (data.githubUser) document.getElementById("username").value = data.githubUser;
  });
});

document.getElementById("save").addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  chrome.storage.local.set({ githubUser: username }, () => {
    chrome.runtime.sendMessage({ action: "checkGitHub" }, (response) => {
      document.getElementById("status").textContent = response.unlocked 
        ? "Unlocked! You committed today." 
        : "Locked! Push a commit first.";
    });
  });
});
