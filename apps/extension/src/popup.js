import { normalizeApiError } from "./api-error.js";
import { clearAuth, loadAuth, login } from "./auth.js";
import "@fontsource/press-start-2p/400.css";
import "./styles.css";

const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const status = document.getElementById("status");
const loginButton = document.getElementById("login-button");
const openButton = document.getElementById("open-button");
const account = document.getElementById("account");

function setStatus(message = "") {
  status.textContent = message;
}

function setBusy(busy) {
  loginButton.disabled = busy;
  loginButton.textContent = busy ? "Signing in..." : "Sign in";
}

function showLogin(message = "") {
  form.hidden = false;
  openButton.hidden = true;
  account.textContent = "";
  setStatus(message);
  email.focus();
}

function showSignedIn(auth) {
  form.hidden = true;
  openButton.hidden = false;
  account.textContent = auth.user.email;
  setStatus("");
  openButton.focus();
}

async function openTerrarium() {
  try {
    await chrome.runtime.sendMessage({ type: "TERRARIUM_OPEN" });
  } catch {
    // The popup still closes when the active tab cannot receive the message.
  }

  window.close();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setBusy(true);
  setStatus("");

  try {
    const auth = await login(email.value.trim(), password.value);

    password.value = "";
    showSignedIn(auth);
    await openTerrarium();
  } catch (error) {
    setStatus(normalizeApiError(error).message);
  } finally {
    setBusy(false);
  }
});

openButton.addEventListener("click", openTerrarium);

async function init() {
  const auth = await loadAuth();

  if (auth && Date.parse(auth.expiresAt) > Date.now()) {
    showSignedIn(auth);
    return;
  }

  if (auth) await clearAuth();

  showLogin();
}

init();
