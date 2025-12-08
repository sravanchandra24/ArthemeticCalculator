const resultDisplay = document.getElementById("result");
const historyDisplay = document.getElementById("history");

let currentInput = "";
let expression = ""; // stores entire expression like "7+5*2"

function appendNumber(num) {
    currentInput += num;
    resultDisplay.textContent = currentInput;
}

function setOperator(op) {
    if (currentInput === "" && expression === "") return;

    // Prevent duplicate operators
    if (currentInput === "" && isOperator(expression.slice(-1))) {
        expression = expression.slice(0, -1) + op;
        historyDisplay.textContent = expression;
        return;
    }

    expression += currentInput + op;
    historyDisplay.textContent = expression;
    currentInput = "";

    autoCalculatePreview();
}

function isOperator(ch) {
    return ["+", "-", "x", "/", "%"].includes(ch);
}

// Auto evaluate expression for preview
function autoCalculatePreview() {
    let safeExpr = expression.replace(/x/g, "*");
    try {
        let result = eval(safeExpr);
        resultDisplay.textContent = result;
    } catch {
        resultDisplay.textContent = "0";
    }
}

function clearAll() {
    currentInput = "";
    expression = "";
    resultDisplay.textContent = "0";
    historyDisplay.textContent = "HISTORY";
}

function clearEntry() {
    currentInput = currentInput.slice(0, -1);
    resultDisplay.textContent = currentInput || "0";
}

function calculate() {
    if (currentInput !== "") {
        expression += currentInput;
    }

    let safeExpr = expression.replace(/x/g, "*");

    try {
        let result = eval(safeExpr);
        resultDisplay.textContent = result;
        historyDisplay.textContent = expression;
        expression = result.toString();  
        currentInput = "";
    } catch {
        resultDisplay.textContent = "Error";
    }
}

// Button events
document.querySelectorAll(".num").forEach(btn => {
    btn.addEventListener("click", () => appendNumber(btn.textContent));
});

document.querySelectorAll(".op").forEach(btn => {
    let op = btn.textContent;

    if (op === "=") {
        btn.addEventListener("click", calculate);
    }
    else if (op === "AC") {
        btn.addEventListener("click", clearAll);
    }
    else if (op === "C") {
        btn.addEventListener("click", clearEntry);
    }
    else {
        btn.addEventListener("click", () => setOperator(op));
    }
});
