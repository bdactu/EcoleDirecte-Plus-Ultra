
"use strict";

(() => {
  if (window.__ULTRA_EXTENSION_LOADED__) return;
  window.__ULTRA_EXTENSION_LOADED__ = true;

  const badge = document.createElement("div");

  badge.textContent = "Ultra : extension active";
  badge.style.cssText = `
    position: fixed;
    right: 12px;
    bottom: 12px;
    z-index: 2147483647;
    padding: 9px 13px;
    border-radius: 12px;
    background: #f5c400;
    color: #171717;
    font: 600 12px Arial, sans-serif;
    box-shadow: 0 3px 14px #0003;
  `;

  document.documentElement.appendChild(badge);

  chrome.runtime.sendMessage(
    { type: "ULTRA_STATUS" },
    (response) => {
      if (chrome.runtime.lastError || !response?.success) {
        badge.textContent = "Ultra : extension indisponible";
        return;
      }

      badge.title = "Version " + response.version;
    }
  );
})();
