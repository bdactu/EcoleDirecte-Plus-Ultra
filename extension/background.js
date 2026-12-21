
"use strict";

chrome.runtime.onInstalled.addListener(() => {
  console.log("EcoleDirecte Plus Ultra : extension installée.");
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message.type !== "string") {
    sendResponse({ success: false, error: "Message invalide." });
    return;
  }

  if (message.type === "ULTRA_STATUS") {
    sendResponse({
      success: true,
      installed: true,
      version: chrome.runtime.getManifest().version
    });
    return;
  }

  sendResponse({
    success: false,
    error: "Action non disponible."
  });
});
