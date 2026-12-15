"use strict";

const sampleAccount = Object.freeze({
  account: "DEMO-2048",
  postalCode: "00000",
  address: "100 Example Avenue, Sampletown",
  balanceCents: 124860
});

const lookupForm = document.querySelector("#lookup-form");
const accountResult = document.querySelector("#account-result");
const reviewPanel = document.querySelector("#review-panel");
const confirmationPanel = document.querySelector("#confirmation-panel");
const propertyInput = document.querySelector("#property-id");
const postalInput = document.querySelector("#postal-code");

function formatCurrency(cents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(cents / 100);
}

function setStep(stepNumber) {
  document.querySelectorAll(".step").forEach((step, index) => {
    step.classList.toggle("is-current", index + 1 === stepNumber);
    step.classList.toggle("is-complete", index + 1 < stepNumber);
    if (index + 1 === stepNumber) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  });
}

function showPanel(panel) {
  [accountResult, reviewPanel, confirmationPanel].forEach((item) => {
    item.hidden = item !== panel;
  });
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function setFieldError(input, errorElement, message) {
  input.setAttribute("aria-invalid", message ? "true" : "false");
  errorElement.textContent = message;
}

lookupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const account = propertyInput.value.trim().toUpperCase();
  const postalCode = postalInput.value.trim();
  const propertyError = document.querySelector("#property-error");
  const postalError = document.querySelector("#postal-error");
  let valid = true;

  if (!account) {
    setFieldError(propertyInput, propertyError, "Enter the sample account number.");
    valid = false;
  } else if (account !== sampleAccount.account) {
    setFieldError(propertyInput, propertyError, "We couldn't find that sample account. Try DEMO-2048.");
    valid = false;
  } else {
    setFieldError(propertyInput, propertyError, "");
  }

  if (!postalCode) {
    setFieldError(postalInput, postalError, "Enter the sample postal code.");
    valid = false;
  } else if (postalCode !== sampleAccount.postalCode) {
    setFieldError(postalInput, postalError, "That postal code doesn't match. Try 00000.");
    valid = false;
  } else {
    setFieldError(postalInput, postalError, "");
  }

  if (!valid) {
    const firstInvalid = lookupForm.querySelector('[aria-invalid="true"]');
    firstInvalid.focus();
    return;
  }

  document.querySelector("#result-account").textContent = sampleAccount.account;
  document.querySelector("#result-address").textContent = sampleAccount.address;
  document.querySelector("#result-balance").textContent = formatCurrency(sampleAccount.balanceCents);
  lookupForm.hidden = true;
  setStep(2);
  showPanel(accountResult);
});

document.querySelector("#pay-button").addEventListener("click", () => {
  document.querySelector("#review-amount").textContent = formatCurrency(sampleAccount.balanceCents);
  setStep(2);
  showPanel(reviewPanel);
});

document.querySelector("#back-button").addEventListener("click", () => {
  showPanel(accountResult);
  document.querySelector("#pay-button").focus();
});

document.querySelector("#confirm-button").addEventListener("click", () => {
  document.querySelector("#receipt-account").textContent = sampleAccount.account;
  document.querySelector("#receipt-amount").textContent = formatCurrency(sampleAccount.balanceCents);
  document.querySelector("#receipt-reference").textContent = `DEMO-${Date.now().toString(36).toUpperCase()}`;
  setStep(3);
  showPanel(confirmationPanel);
  document.querySelector("#confirmation-heading").focus();
});

document.querySelector("#start-over-button").addEventListener("click", () => {
  lookupForm.reset();
  lookupForm.hidden = false;
  [propertyInput, postalInput].forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
  document.querySelector("#property-error").textContent = "";
  document.querySelector("#postal-error").textContent = "";
  setStep(1);
  [accountResult, reviewPanel, confirmationPanel].forEach((panel) => {
    panel.hidden = true;
  });
  propertyInput.focus();
  lookupForm.scrollIntoView({ behavior: "smooth", block: "center" });
});
