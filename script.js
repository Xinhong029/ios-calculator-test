const display = document.getElementById("display");
const buttons = document.querySelector(".button-grid");

const state = {
  current: "0",
  previous: null,
  operator: null,
  overwrite: false,
};

function formatValue(value) {
  const [integer, fraction] = value.toString().split(".");
  const formattedInteger = Number(integer).toLocaleString("en-US");
  return fraction ? `${formattedInteger}.${fraction}` : formattedInteger;
}

function updateDisplay() {
  display.textContent = formatValue(state.current);
}

function clearActiveOperators() {
  document
    .querySelectorAll(".key-operator.is-active")
    .forEach((button) => button.classList.remove("is-active"));
}

function compute() {
  if (state.previous === null || state.operator === null) {
    return Number(state.current);
  }

  const prev = Number(state.previous);
  const current = Number(state.current);

  switch (state.operator) {
    case "+":
      return prev + current;
    case "-":
      return prev - current;
    case "*":
      return prev * current;
    case "/":
      return current === 0 ? NaN : prev / current;
    default:
      return current;
  }
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { action, value } = button.dataset;

  if (action === "digit") {
    clearActiveOperators();
    if (state.overwrite || state.current === "0") {
      state.current = value;
      state.overwrite = false;
    } else {
      state.current += value;
    }
  }

  if (action === "decimal") {
    clearActiveOperators();
    if (state.overwrite) {
      state.current = "0.";
      state.overwrite = false;
    } else if (!state.current.includes(".")) {
      state.current += ".";
    }
  }

  if (action === "clear") {
    state.current = "0";
    state.previous = null;
    state.operator = null;
    state.overwrite = false;
    clearActiveOperators();
  }

  if (action === "toggle-sign") {
    state.current = String(Number(state.current) * -1);
  }

  if (action === "percent") {
    state.current = String(Number(state.current) / 100);
  }

  if (action === "operator") {
    if (state.operator && !state.overwrite) {
      state.current = String(compute());
    }
    state.previous = state.current;
    state.operator = value;
    state.overwrite = true;
    clearActiveOperators();
    button.classList.add("is-active");
  }

  if (action === "equals") {
    const result = compute();
    state.current = Number.isFinite(result) ? String(result) : "Error";
    state.previous = null;
    state.operator = null;
    state.overwrite = true;
    clearActiveOperators();
  }

  updateDisplay();
});

updateDisplay();
