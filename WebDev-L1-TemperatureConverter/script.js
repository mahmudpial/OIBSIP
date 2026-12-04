const ABSOLUTE_ZERO = Object.freeze({
  celsius: -273.15,
  fahrenheit: -459.67,
  kelvin: 0,
});

function isBelowAbsoluteZero(value, unit) {
  return value < ABSOLUTE_ZERO[unit];
}

function toCelsius(value, unit) {
  switch (unit) {
    case "celsius":
      return value;
    case "fahrenheit":
      return (value - 32) * 5 / 9;
    case "kelvin":
      return value - 273.15;
    default:
      throw new RangeError("Choose Celsius, Fahrenheit, or Kelvin.");
  }
}

function roundToTwo(value) {
  const rounded = Number(value.toFixed(2));
  return Object.is(rounded, -0) ? 0 : rounded;
}

function convertTemperature(value, unit) {
  const celsius = toCelsius(value, unit);

  return {
    celsius: roundToTwo(celsius),
    fahrenheit: roundToTwo(celsius * 9 / 5 + 32),
    kelvin: roundToTwo(celsius + 273.15),
  };
}

const form = document.querySelector("#temperature-form");
const temperatureInput = document.querySelector("#temperature");
const unitSelect = document.querySelector("#unit");
const errorMessage = document.querySelector("#input-error");
const resultsSection = document.querySelector("#results");
const resultValues = {
  celsius: document.querySelector('[data-result="celsius"]'),
  fahrenheit: document.querySelector('[data-result="fahrenheit"]'),
  kelvin: document.querySelector('[data-result="kelvin"]'),
};

function clearResults() {
  resultsSection.hidden = true;
  Object.values(resultValues).forEach((result) => {
    result.textContent = "";
  });
}

function clearFeedback() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  temperatureInput.setAttribute("aria-invalid", "false");
  clearResults();
}

function showError(message) {
  clearResults();
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  temperatureInput.setAttribute("aria-invalid", "true");
  temperatureInput.focus();
}

function formatTemperature(value) {
  return String(value);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFeedback();

  const rawValue = temperatureInput.value.trim();

  if (rawValue === "") {
    showError("Enter a temperature before converting.");
    return;
  }

  const value = Number(rawValue);

  if (!Number.isFinite(value)) {
    showError("Enter a valid number, such as 25 or -10.5.");
    return;
  }

  const unit = unitSelect.value;

  if (isBelowAbsoluteZero(value, unit)) {
    const unitLabel = unit.charAt(0).toUpperCase() + unit.slice(1);
    const threshold = ABSOLUTE_ZERO[unit];
    const symbol = { celsius: "°C", fahrenheit: "°F", kelvin: "K" }[unit];
    showError(
      `${unitLabel} cannot be below absolute zero (${threshold} ${symbol}). Enter that value or higher.`,
    );
    return;
  }

  const converted = convertTemperature(value, unit);

  if (!Object.values(converted).every(Number.isFinite)) {
    showError("That number is too large to convert.");
    return;
  }

  Object.entries(converted).forEach(([unitName, result]) => {
    resultValues[unitName].textContent = formatTemperature(result);
  });

  temperatureInput.setAttribute("aria-invalid", "false");
  resultsSection.hidden = false;
});

temperatureInput.addEventListener("input", clearFeedback);
unitSelect.addEventListener("change", clearFeedback);
