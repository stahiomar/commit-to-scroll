async function hasCommittedToday(username, token) {
  if (!username) return false;
  try {
    const host = "api." + "github.com";
    const today = new Date().toISOString().split("T")[0];
    const query = encodeURIComponent(`author:${username} committer-date:>=${today}`);
    const url = `https://${host}/search/commits?q=${query}`;
    
    const headers = {
      Accept: "application/vnd.github+json"
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, { headers, cache: "no-store" });
    if (!response.ok) return false;
    
    const data = await response.json();
    return data.total_count > 0;
  } catch (error) {
    console.error("GitHub API error:", error);
    return false;
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "checkGitHub") {
    chrome.storage.local.get(["githubUser", "githubToken"], async (data) => {
      const unlocked = await hasCommittedToday(data.githubUser, data.githubToken);
      sendResponse({ unlocked });
    });
    return true;
  }
});


chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "checkGitHub") {
    chrome.storage.local.get(["githubUser", "githubToken"], async (data) => {
      const unlocked = await hasCommittedToday(data.githubUser, data.githubToken);
      sendResponse({ unlocked });
    });
    return true;
  }
});
