const passwordInput = document.querySelector("#password");
const visibilityButton = document.querySelector("#visibility-button");
const inputWrap = document.querySelector("#input-wrap");
const characterCount = document.querySelector("#character-count");
const requirementsCount = document.querySelector("#requirements-count");
const resultPanel = document.querySelector("#result-panel");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");
const requirementRows = [...document.querySelectorAll(".requirement")];

const ruleChecks = {
  length: (password) => Array.from(password).length >= 8,
  uppercase: (password) => /[A-Z]/.test(password),
  lowercase: (password) => /[a-z]/.test(password),
  digit: (password) => /[0-9]/.test(password),
  special: (password) => /[!@#$]/.test(password),
};

const allowedCharacters = /^[A-Za-z0-9!@#$]*$/;

function setResult(state, title, message) {
  resultPanel.dataset.state = state;
  resultTitle.textContent = title;
  resultMessage.textContent = message;
}

function updateChecker() {
  const password = passwordInput.value;
  const length = Array.from(password).length;
  const hasInput = length > 0;
  const hasOnlyAllowedCharacters = allowedCharacters.test(password);
  const passedRules = Object.entries(ruleChecks)
    .filter(([, check]) => check(password))
    .map(([name]) => name);

  characterCount.textContent = `${length} ${length === 1 ? "character" : "characters"}`;
  requirementsCount.textContent = `${passedRules.length} of 5 met`;
  passwordInput.setAttribute("aria-invalid", String(hasInput && !hasOnlyAllowedCharacters));
  inputWrap.classList.toggle("invalid-char", hasInput && !hasOnlyAllowedCharacters);

  for (const row of requirementRows) {
    const passed = passedRules.includes(row.dataset.rule);
    row.classList.toggle("is-met", hasInput && passed);
    row.querySelector(".rule-state").textContent = hasInput ? (passed ? "Met" : "Needed") : "Needed";
  }

  if (!hasInput) {
    setResult("idle", "Ready when you are", "Your results will appear here as you type.");
  } else if (!hasOnlyAllowedCharacters) {
    setResult("invalid", "Unsupported character", "Use letters, numbers, and only these symbols: ! @ # $");
  } else if (passedRules.length === Object.keys(ruleChecks).length) {
    setResult("accepted", "Pattern accepted", "All five format requirements are met.");
  } else {
    const remaining = Object.keys(ruleChecks).length - passedRules.length;
    setResult("rejected", "Not quite there yet", `${remaining} ${remaining === 1 ? "requirement is" : "requirements are"} still missing.`);
  }
}

passwordInput.addEventListener("input", updateChecker);

visibilityButton.addEventListener("click", () => {
  const shouldShow = passwordInput.type === "password";
  passwordInput.type = shouldShow ? "text" : "password";
  visibilityButton.setAttribute("aria-label", shouldShow ? "Hide password" : "Show password");
  visibilityButton.setAttribute("aria-pressed", String(shouldShow));
  passwordInput.focus();
});

updateChecker();
