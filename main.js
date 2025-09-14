const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const historyList = document.getElementById("historyList");

let expression = "";

// Button clicks
document.getElementById("buttons").addEventListener("click", (e) => {
  if (!e.target.classList.contains("btn")) return;
  const value = e.target.innerText;

  if (e.target.id === "clear") {
    expression = "";
    updateDisplay();
    return;
  }
  if (e.target.id === "del") {
    expression = expression.slice(0, -1);
    updateDisplay();
    return;
  }
  if (e.target.id === "equal") {
    calculate();
    return;
  }

  expression += mapInput(value);
  updateDisplay();
});

// Map special buttons
function mapInput(val) {
  switch (val) {
    case "π":
      return "Math.PI";
    case "e":
      return "Math.E";
    case "√":
      return "Math.sqrt(";
    case "^":
      return "**";
    case "sin":
      return "Math.sin(";
    case "cos":
      return "Math.cos(";
    case "tan":
      return "Math.tan(";
    case "log":
      return "Math.log10(";
    case "ln":
      return "Math.log(";
    default:
      return val;
  }
}

// Display update
function updateDisplay() {
  expressionEl.textContent = expression;
  resultEl.textContent = "= 0";
}

// Calculate
function calculate() {
  try {
    let evalResult = eval(expression);
    if (!isFinite(evalResult)) throw Error("Invalid");
    resultEl.textContent = "= " + evalResult;
    addToHistory(expression, evalResult);
    expression = evalResult.toString();
  } catch {
    resultEl.textContent = "Error";
  }
}

// History
function addToHistory(exp, res) {
  const item = document.createElement("div");
  item.className = "history-item";
  item.innerHTML = `<span>${exp}</span> = <strong>${res}</strong>`;
  item.addEventListener("click", () => {
    expression = res.toString();
    updateDisplay();
    resultEl.textContent = "= " + res;
  });
  historyList.prepend(item);
}

document.getElementById("clearHistory").addEventListener("click", () => {
  historyList.innerHTML = "";
});

// Keyboard support
window.addEventListener("keydown", (e) => {
  if (e.key === "Enter") calculate();
  else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (/[\d+\-*/().]/.test(e.key)) {
    expression += e.key;
    updateDisplay();
  }
});
