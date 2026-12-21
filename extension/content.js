
"use strict";

(() => {
  if (window.__ULTRA_BRIDGE__) return;
  window.__ULTRA_BRIDGE__ = true;

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.data?.type !== "ULTRA_CHECK_EXTENSION") return;

    window.postMessage({
      type: "ULTRA_EXTENSION_STATUS",
      response: {
        success: true,
        extension: "EcoleDirecte Plus Ultra",
        version: chrome.runtime.getManifest().version
      }
    }, window.location.origin);
  });
})();
