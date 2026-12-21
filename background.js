async function getScrollStatus(username, token, scrollMinutes = 15) {
  if (!username) return { unlocked: false, minutesLeft: 0 };
  try {
    const host = "api." + "github.com";
    const query = encodeURIComponent(`author:${username}`);
    const url = `https://${host}/search/commits?q=${query}&sort=committer-date&order=desc&per_page=1`;

    const headers = { Accept: "application/vnd.github+json" };
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(url, { headers, cache: "no-store" });
    if (!response.ok) return { unlocked: false, minutesLeft: 0 };

    const data = await response.json();
    if (!data.items || data.items.length === 0) return { unlocked: false, minutesLeft: 0 };

    const latestCommitDate = new Date(data.items[0].commit.committer.date).getTime();
    const elapsedMs = Date.now() - latestCommitDate;
    const allowedMs = scrollMinutes * 60 * 1000;

    if (elapsedMs < allowedMs) {
      const minutesLeft = Math.ceil((allowedMs - elapsedMs) / 60000);
      return { unlocked: true, minutesLeft };
    }

    return { unlocked: false, minutesLeft: 0 };
  } catch (error) {
    console.error("GitHub API error:", error);
    return { unlocked: false, minutesLeft: 0 };
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "checkGitHub") {
    chrome.storage.local.get(["githubUser", "githubToken", "scrollMinutes"], async (data) => {
      const status = await getScrollStatus(data.githubUser, data.githubToken, data.scrollMinutes || 15);
      sendResponse(status);
    });
    return true;
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.url) return;

  const isExtensionPage =
    changeInfo.url.startsWith("chrome://extensions") ||
    changeInfo.url.startsWith("brave://extensions") ||
    changeInfo.url.startsWith("edge://extensions");

  if (isExtensionPage) {
    chrome.storage.local.get(["strictUntil"], (data) => {
      if (data.strictUntil && Date.now() < data.strictUntil) {
        chrome.tabs.update(tabId, { url: "about:blank" });
      }
    });
  }
});
