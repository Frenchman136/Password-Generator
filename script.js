const letters = [
  "a","b","c","d","e","f","g","h","i","j","k","l","m",
  "n","o","p","q","r","s","t","u","v","w","x","y","z",
  "A","B","C","D","E","F","G","H","I","J","K","L","M",
  "N","O","P","Q","R","S","T","U","V","W","X","Y","Z"
];

const numbers = ["0","1","2","3","4","5","6","7","8","9"];

const symbols = [
  "!","@","#","$","%","^","&","*","(",")","_","+","-","=",
  "[","]","{","}","|",";",":",",",".","<",">","?"
];

const generateBtn = document.getElementById("generate-btn");
const firstHolder = document.getElementById("first-holder");
const secondHolder = document.getElementById("second-holder");
const passwordLengthInput = document.getElementById("password-length");
const lengthValue = document.getElementById("length-value");
const includeNumbersInput = document.getElementById("include-numbers");
const includeSymbolsInput = document.getElementById("include-symbols");
const copyStatus = document.getElementById("copy-status");

function buildCharacterPool() {
  let pool = [...letters];

  if (includeNumbersInput.checked) {
    pool = pool.concat(numbers);
  }

  if (includeSymbolsInput.checked) {
    pool = pool.concat(symbols);
  }

  return pool;
}

function randomCharFrom(pool) {
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

function generatePassword(length) {
  const pool = buildCharacterPool();
  let password = "";

  for (let i = 0; i < length; i++) {
    password += randomCharFrom(pool);
  }

  return password;
}

function updateLengthLabel() {
  lengthValue.textContent = passwordLengthInput.value;
}

function showCopyStatus(message) {
  copyStatus.textContent = message;
}

function fallbackCopyText(text) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  tempInput.setAttribute("readonly", "");
  tempInput.style.position = "absolute";
  tempInput.style.left = "-9999px";
  document.body.appendChild(tempInput);
  tempInput.select();

  const copied = document.execCommand("copy");
  document.body.removeChild(tempInput);
  return copied;
}

function flashCopiedState(holderButton) {
  holderButton.classList.add("copied");
  setTimeout(function () {
    holderButton.classList.remove("copied");
  }, 700);
}

async function copyPasswordFrom(holderButton) {
  const password = holderButton.textContent.trim();

  if (!password || password === "Click Generate") {
    showCopyStatus("Generate a password first.");
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(password);
    } else {
      const copied = fallbackCopyText(password);
      if (!copied) {
        throw new Error("Fallback copy failed.");
      }
    }

    flashCopiedState(holderButton);
    showCopyStatus("Password copied.");
  } catch (error) {
    showCopyStatus("Copy failed. Try HTTPS/localhost or copy manually.");
  }
}

passwordLengthInput.addEventListener("input", updateLengthLabel);

generateBtn.addEventListener("click", function () {
  const selectedLength = Number(passwordLengthInput.value);

  firstHolder.textContent = generatePassword(selectedLength);
  secondHolder.textContent = generatePassword(selectedLength);
  showCopyStatus("Click a password to copy it.");
});

firstHolder.addEventListener("click", function () {
  copyPasswordFrom(firstHolder);
});

secondHolder.addEventListener("click", function () {
  copyPasswordFrom(secondHolder);
});

updateLengthLabel();
