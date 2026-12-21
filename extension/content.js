
"use strict";

(() => {
  if (window.__ULTRA_BRIDGE__) return;
  window.__ULTRA_BRIDGE__ = true;

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.data?.type !== "ULTRA_CHECK_EXTENSION") return;

    chrome.runtime.sendMessage(
      { type: "ULTRA_PING" },
      (response) => {
        window.postMessage({
          type: "ULTRA_EXTENSION_STATUS",
          response: chrome.runtime.lastError
            ? { success: false }
            : response
        }, window.location.origin);
      }
    );
  });
})();
