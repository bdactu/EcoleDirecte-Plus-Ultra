
"use strict";

chrome.runtime.onInstalled.addListener(() => {
  console.log("Ultra 1.1.0 installé.");
});

chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {

    if (message?.type === "ULTRA_PING") {
      sendResponse({
        success: true,
        extension: "EcoleDirecte Plus Ultra",
        version: "1.1.0"
      });
      return;
    }

    sendResponse({
      success: false,
      error: "Commande inconnue."
    });
  }
);
