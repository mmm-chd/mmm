import { createRoot } from "react-dom/client";
import App from "./App";
import cssText from "./styles.css?inline";

const HOST_ID = "terrarium-extension-root";

function mount() {
  const existing = document.getElementById(HOST_ID);

  if (existing && existing.shadowRoot?.childElementCount) {
    return existing;
  }

  if (existing) {
    existing.remove();
  }

  const host = document.createElement("div");

  host.id = HOST_ID;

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

  createRoot(appRoot).render(<App />);

  return host;
}

mount();

if (!window.__TERRARIUM_LISTENER__) {
  window.__TERRARIUM_LISTENER__ = true;

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type !== "TOGGLE_TERRARIUM") return;

    const host = mount();

    host.style.display =
      host.style.display === "none" ? "block" : "none";
  });
}
