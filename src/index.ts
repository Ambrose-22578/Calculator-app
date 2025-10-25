// Grab elements
const display = document.getElementById("display") as HTMLDivElement;
const buttons = document.querySelectorAll<HTMLButtonElement>(".buttons button");
const themeRange = document.getElementById("themeRange") as HTMLInputElement;
const body = document.body;

// Calculator state
let currentInput = "0";

// Update display
function updateDisplay(): void {
  display.textContent = currentInput;
}

// Handle number and operator button clicks
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (!value) return;

    switch (value) {
      case "DEL":
        handleDelete();
        break;
      case "RESET":
        handleReset();
        break;
      case "=":
        handleEquals();
        break;
      default:
        handleInput(value);
    }
  });
});

// Functions for calculator logic
function handleInput(value: string): void {
  // Replace "x" with "*" for multiplication
  if (value === "x") value = "*";

  if (currentInput === "0" && /[0-9.]/.test(value)) {
    currentInput = value;
  } else {
    currentInput += value;
  }

  updateDisplay();
}

function handleDelete(): void {
  if (currentInput.length === 1) {
    currentInput = "0";
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

function handleReset(): void {
  currentInput = "0";
  updateDisplay();
}

function handleEquals(): void {
  try {
    // Use Function() for safer evaluation
    const result = new Function(`return ${currentInput}`)();
    currentInput = String(result);
  } catch (err) {
    currentInput = "Error";
  }
  updateDisplay();
}

// Theme switching logic
themeRange.addEventListener("input", () => {
  const theme = themeRange.value;
  body.className = `theme-${theme}`;
});
