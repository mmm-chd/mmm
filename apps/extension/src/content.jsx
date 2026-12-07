import { createRoot } from "react-dom/client";
import App from "./App";
import cssText from "./styles.css?inline";

if (!window.__TERRARIUM_CONTENT_LOADED__) {
  window.__TERRARIUM_CONTENT_LOADED__ = true;

  const host = document.createElement("div");

  host.id = "terrarium-extension-root";

  host.style.cssText = `
    position: fixed;
    right: 0;
    bottom: 0;
    width: min(380px, 100vw);
    height: 100dvh;
    z-index: 2147483647;
    pointer-events: none;
    display: none;
  `;

  const shadow = host.attachShadow({ mode: "open" });

  const style = document.createElement("style");
  style.textContent = cssText;

  const appRoot = document.createElement("div");
  appRoot.style.cssText = "width:100%;height:100%;";

  shadow.append(style, appRoot);
  document.documentElement.appendChild(host);

  const root = createRoot(appRoot);

  root.render(<App />);

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "TOGGLE_TERRARIUM") {
      host.style.display =
        host.style.display === "none" ? "block" : "none";
    }
  });
}