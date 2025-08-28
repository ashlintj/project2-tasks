const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

function updateDisplay() {
  display.value = currentInput || "0";
}

function calculate() {
  try {
    if (currentInput.includes("/0")) {
      currentInput = "Error: Divide by 0";
    } else {
      
      currentInput = eval(currentInput).toString();
    }
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const action = btn.dataset.action;

    if (action === "clear") {
      currentInput = "";
    } else if (action === "backspace") {
      currentInput = currentInput.slice(0, -1);
    } else if (action === "equals") {
      calculate();
      return;
    } else if (value) {
      currentInput += value;
    }
    updateDisplay();
  });
});
document.addEventListener("keydown", e => {
  if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
    currentInput += e.key;
  } else if (e.key === "Enter") {
    calculate();
    return;
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  } else if (e.key === "Escape") {
    currentInput = "";
  }
  updateDisplay();
});

updateDisplay();
