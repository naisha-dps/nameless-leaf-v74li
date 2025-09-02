const nameInput = document.querySelector("input#name");
const emailInput = document.querySelector("input#email");
const YearInput = document.querySelector("input#Year");
const FeelInput = document.querySelector("input#Feel");
const knowSelect = document.querySelector("select#know");

const isNameValid = (name) => (name !== "" ? true : "Name can't be empty");

const isEmailValid = (email) =>
  email.includes("@dpsrkp.net") ? true : "Enter a valid @dpsrkp.net email";

const isYearValid = (year) => (year !== "" ? true : "Year can't be empty");

const isDepartmentValid = (know) =>
  know !== "" ? true : "Department can't be empty";

const isFeelValid = (c) => (Feel !== "" ? true : "Work can't be empty");

function handleSubmit(e) {
  e.preventDefault();

  const validationRes = [
    isNameValid(nameInput.value),
    isEmailValid(emailInput.value),
    isYearValid(YearInput.value),
    isFeelValid(FeelInput.value),
    isDepartmentValid(knowSelect.value)
  ];

  const fieldsValid = validationRes.every((v) => v === true);

  if (!fieldsValid) {
    alert(validationRes.find((m) => typeof m === "string"));

    return;
  }

  alert(
    `Hello, ${nameInput.value} <${emailInput.value}>from ${knowSelect.value}`
  );
}

document.querySelector("form").addEventListener("submit", handleSubmit);
