async function hasCommittedToday(username) {
  if (!username) return false;
  try {
    const host = "api." + "github.com";
    const url = `https://${host}/users/${encodeURIComponent(username)}/events/public`;
    const response = await fetch(url);
    
    if (!response.ok) return false;
    const events = await response.json();

    const today = new Date().toISOString().split("T")[0];

    return events.some(
      (event) => event.type === "PushEvent" && event.created_at.startsWith(today)
    );
  } catch (error) {
    console.error("GitHub API error:", error);
    return false;
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "checkGitHub") {
    chrome.storage.local.get(["githubUser"], async (data) => {
      const unlocked = await hasCommittedToday(data.githubUser);
      sendResponse({ unlocked });
    });
    return true;
  }
});
