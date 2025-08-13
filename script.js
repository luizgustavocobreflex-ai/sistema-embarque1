const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw7Nn6zD71U-vqyfpm-FgiBpViAifPmkF0mi_WrmJYB7gVuxN2UvdgRaWfKM1uWQGyQTg/exec";

const loginScreen = document.getElementById("login-screen");
const nfScreen = document.getElementById("nf-screen");

const loginUser = document.getElementById("usuario");
const loginPass = document.getElementById("senha");
const loginError = document.getElementById("login-error");

const nfInput = document.getElementById("nf-input");
const nfMsg = document.getElementById("nf-msg");

const btnLogin = document.getElementById("btn-login");
const btnSendNF = document.getElementById("btn-send-nf");
const btnLogout = document.getElementById("btn-logout");

const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

// ----- Funções de navegação -----
function showLogin() {
  loginScreen.classList.add("active");
  nfScreen.classList.remove("active");
  loginUser.value = "";
  loginPass.value = "";
  loginError.textContent = "";
  nfInput.value = "";
  nfMsg.textContent = "";
}

function showNFScreen() {
  loginScreen.classList.remove("active");
  nfScreen.classList.add("active");
}

// ----- Login -----
btnLogin.addEventListener("click", () => {
  const user = loginUser.value.trim();
  const pass = loginPass.value.trim();

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    showNFScreen();
  } else {
    loginError.textContent = "Usuário ou senha incorretos.";
  }
});

// Permitir Enter no login
[loginUser, loginPass].forEach(input => {
  input.addEventListener("keypress", e => {
    if (e.key === "Enter") btnLogin.click();
  });
});

// ----- Logout -----
btnLogout.addEventListener("click", () => {
  showLogin();
});

// ----- Envio de NF -----
btnSendNF.addEventListener("click", () => {
  const nf = nfInput.value.trim();
  const usuario = loginUser.value.trim();

  if (!nf) {
    nfMsg.style.color = "red";
    nfMsg.textContent = "Por favor, digite o número da NF.";
    return;
  }

  nfMsg.style.color = "black";
  nfMsg.textContent = "Enviando NF...";
  btnSendNF.disabled = true;

  fetch(SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ nf: nf, usuario: usuario })
  })
    .then(response => {
      if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (data.success) {
        nfMsg.style.color = "green";
        nfMsg.textContent = data.message;
        nfInput.value = "";
      } else {
        nfMsg.style.color = "red";
        nfMsg.textContent = data.message;
      }
    })
    .catch(err => {
      nfMsg.style.color = "red";
      nfMsg.textContent = "Erro ao enviar NF: " + err.message;
    })
    .finally(() => {
      btnSendNF.disabled = false;
    });
});

// Permitir Enter no campo NF
nfInput.addEventListener("keypress", e => {
  if (e.key === "Enter") btnSendNF.click();
});

// ----- Inicialização -----
showLogin();
