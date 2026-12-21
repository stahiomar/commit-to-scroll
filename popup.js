document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["githubUser", "githubToken"], (data) => {
    if (data.githubUser) document.getElementById("username").value = data.githubUser;
    if (data.githubToken) document.getElementById("token").value = data.githubToken;
  });
});

document.getElementById("save").addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const token = document.getElementById("token").value.trim();
  
  chrome.storage.local.set({ githubUser: username, githubToken: token }, () => {
    chrome.runtime.sendMessage({ action: "checkGitHub" }, (response) => {
      document.getElementById("status").textContent = response.unlocked 
        ? "Unlocked! You committed today." 
        : "Locked! Push a commit first.";
    });
  });
});
