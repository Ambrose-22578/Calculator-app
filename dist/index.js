// Grab elements
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const themeRange = document.getElementById("themeRange");
const body = document.body;
// Calculator state
let currentInput = "0";
// Update display
function updateDisplay() {
    display.textContent = currentInput;
}
// Handle number and operator button clicks
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        if (!value)
            return;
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
function handleInput(value) {
    // Replace "x" with "*" for multiplication
    if (value === "x")
        value = "*";
    if (currentInput === "0" && /[0-9.]/.test(value)) {
        currentInput = value;
    }
    else {
        currentInput += value;
    }
    updateDisplay();
}
function handleDelete() {
    if (currentInput.length === 1) {
        currentInput = "0";
    }
    else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}
function handleReset() {
    currentInput = "0";
    updateDisplay();
}
function handleEquals() {
    try {
        // Use Function() for safer evaluation
        const result = new Function(`return ${currentInput}`)();
        currentInput = String(result);
    }
    catch (err) {
        currentInput = "Error";
    }
    updateDisplay();
}
// Theme switching logic
themeRange.addEventListener("input", () => {
    const theme = themeRange.value;
    body.className = `theme-${theme}`;
});
export {};
//# sourceMappingURL=index.js.map