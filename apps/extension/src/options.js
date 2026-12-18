import { login, logout, restoreSession } from "./auth.js";
import "@fontsource/press-start-2p/400.css";
import "./styles.css";
import { initPondBackground } from "./pond-background.js";

const loading = document.getElementById("loading");
const signedOut = document.getElementById("signed-out");
const signedIn = document.getElementById("signed-in");
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("login-button");
const logoutButton = document.getElementById("logout-button");
const accountEmail = document.getElementById("account-email");
const sessionExpiry = document.getElementById("session-expiry");
const status = document.getElementById("status");

const pondCanvas = document.getElementById("pond-canvas");
const destroyPond = initPondBackground(pondCanvas);
let currentAuth = null;

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function showSignedOut(message = "") {
  loading.hidden = true;
  signedIn.hidden = true;
  signedOut.hidden = false;
  showStatus(message);
  emailInput.focus();
}

function showSignedIn(auth, message = "") {
  currentAuth = auth;
  loading.hidden = true;
  signedOut.hidden = true;
  signedIn.hidden = false;
  accountEmail.textContent = auth.user.email;
  sessionExpiry.textContent = new Date(auth.expiresAt).toLocaleString();
  showStatus(message);
}

function setBusy(busy) {
  loginButton.disabled = busy;
  logoutButton.disabled = busy;
  loginButton.textContent = busy ? "Signing in..." : "Sign in";
  logoutButton.textContent = busy ? "Signing out..." : "Sign out";
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setBusy(true);
  showStatus("");

  try {
    const auth = await login(emailInput.value.trim(), passwordInput.value);
    passwordInput.value = "";
    showSignedIn(auth, "Signed in.");
  } catch (error) {
    showStatus(error.message, true);
  } finally {
    setBusy(false);
  }
});

logoutButton.addEventListener("click", async () => {
  if (!currentAuth) return;

  setBusy(true);
  showStatus("");

  try {
    const { online } = await logout(currentAuth.token);
    currentAuth = null;
    showSignedOut(
      online
        ? "Signed out."
        : "Signed out on this browser. The server could not be reached."
    );
  } finally {
    setBusy(false);
  }
});

async function init() {
  const result = await restoreSession();

  if (result.auth) {
    showSignedIn(
      result.auth,
      result.online
        ? ""
        : "Session saved, but the server could not be reached."
    );
  } else {
    showSignedOut(
      result.online ? "" : "The server could not be reached. Local Pomodoro still works."
    );
  }
}

init();
