"use strict";

const form = document.querySelector("#registration");
const result = document.querySelector("#result");
const fields = Array.from(form.querySelectorAll("input"));
const password = document.querySelector("#password");
const confirmation = document.querySelector("#confirmation");

function getError(field) {
  const value = field.value;
  switch (field.id) {
    case "name":
      return Array.from(value.trim()).length >= 2
        ? "" : "Введіть ім'я щонайменше з 2 символів.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? "" : "Введіть email у форматі name@example.com.";
    case "password":
      return Array.from(value).length >= 6 && value.trim().length > 0
        ? "" : "Введіть пароль щонайменше з 6 символів.";
    case "confirmation":
      return value.length > 0 && value === password.value
        ? "" : "Підтвердження має збігатися з паролем.";
    case "terms":
      return field.checked ? "" : "Підтвердьте погодження з умовами.";
    default:
      return "";
  }
}

function validate(field) {
  const error = getError(field);
  field.classList.toggle("is-invalid", Boolean(error));
  field.classList.toggle("is-valid", !error);
  field.setAttribute("aria-invalid", String(Boolean(error)));
  document.querySelector("#" + field.id + "-error").textContent = error;
  return !error;
}

fields.forEach((field) => {
  field.addEventListener("input", () => {
    result.textContent = "";
    validate(field);
    if (field === password &&
        (confirmation.value || confirmation.hasAttribute("aria-invalid"))) {
      validate(confirmation);
    }
  });
  field.addEventListener("blur", (event) => {
    if (event.relatedTarget && event.relatedTarget.id === "clear") return;
    validate(field);
  });
});

form.addEventListener("submit", (event) => {
  // Навчальний приклад не надсилає дані навіть за успішної перевірки.
  event.preventDefault();
  const valid = fields.map(validate).every(Boolean);
  result.textContent = valid ? "Форму успішно заповнено!" : "";
  if (!valid) {
    fields.find((field) => field.classList.contains("is-invalid")).focus();
  }
});

document.querySelector("#clear").addEventListener("click", () => {
  form.reset();
  fields.forEach((field) => {
    field.classList.remove("is-invalid", "is-valid");
    field.removeAttribute("aria-invalid");
    document.querySelector("#" + field.id + "-error").textContent = "";
  });
  result.textContent = "";
});

