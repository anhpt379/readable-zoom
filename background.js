// Apply zoom to all new tabs/pages except Google Docs
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    if (!tab.url.startsWith("https://docs.google.com/document/")) {
      chrome.tabs.setZoom(tabId, 1.05, () => {
        if (chrome.runtime.lastError) {
          console.warn("Zoom failed:", chrome.runtime.lastError.message);
        } else {
          console.log(`🔍 Zoom set to 105% for ${tab.url}`);
        }
      });
    }
  }
});

// Also enforce zoom when switching tabs
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (
      tab &&
      tab.url &&
      !tab.url.startsWith("https://docs.google.com/document/")
    ) {
      chrome.tabs.setZoom(activeInfo.tabId, 1.05, () => {
        if (chrome.runtime.lastError) {
          console.warn("Zoom failed:", chrome.runtime.lastError.message);
        }
      });
    }
  });
});
