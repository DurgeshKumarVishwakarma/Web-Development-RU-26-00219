const firstInput = document.querySelector("#first");
const secondInput = document.querySelector("#second");
const result = document.querySelector("#result");

// One function per operation
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function showResult(text, isError = false) {
  result.textContent = text;
  result.classList.toggle("error", isError);
}

function calculate(operation) {
  if (firstInput.value === "" || secondInput.value === "") {
    showResult("Please enter both numbers.", true);
    return;
  }

  const a = Number(firstInput.value);
  const b = Number(secondInput.value);

  if (operation === divide && b === 0) {
    showResult("Cannot divide by zero.", true);
    return;
  }

  // Rounding hides floating-point noise such as 0.1 + 0.2 = 0.30000000000000004
  const answer = Number(operation(a, b).toPrecision(12));
  showResult(`Result: ${answer}`);
}

document.querySelector("#add").addEventListener("click", () => calculate(add));
document.querySelector("#subtract").addEventListener("click", () => calculate(subtract));
document.querySelector("#multiply").addEventListener("click", () => calculate(multiply));
document.querySelector("#divide").addEventListener("click", () => calculate(divide));
