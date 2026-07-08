// Data registers state machine
let currentVal = "0";
let memoryVal = "";
let currentOp = null;
let resetOnNextInput = false;

const outputDisplay = document.getElementById("output-view");
const historyDisplay = document.getElementById("history-view");
const wrapper = document.querySelector(".calc-wrapper");
const modeToggleBtn = document.getElementById("modeToggle");

// Dynamic Sliding Layout Engine Trigger
function toggleScientificMode() {
    wrapper.classList.toggle("scientific-active");
    if (wrapper.classList.contains("scientific-active")) {
        modeToggleBtn.textContent = "Sci-Mode On";
        modeToggleBtn.classList.add("active-mode");
    } else {
        modeToggleBtn.textContent = "Sci-Mode Off";
        modeToggleBtn.classList.remove("active-mode");
    }
}

// Basic Inputs Processing
function pressNum(num) {
    if (currentVal === "0" || resetOnNextInput) {
        currentVal = num;
        resetOnNextInput = false;
    } else {
        currentVal += num;
    }
    refreshDisplay();
}

function pressDecimal(dot) {
    if (resetOnNextInput) {
        currentVal = "0.";
        resetOnNextInput = false;
        refreshDisplay();
        return;
    }
    if (!currentVal.includes(".")) {
        currentVal += dot;
        refreshDisplay();
    }
}

function pressOp(op) {
    if (currentOp !== null && currentVal !== "") {
        executeCalculation();
    }
    currentOp = op;
    memoryVal = currentVal;
    currentVal = "";
    resetOnNextInput = false;
    refreshDisplay();
}

// Functional Controls Module (AC, DEL, %)
function pressAction(action) {
    if (action === 'AC') {
        currentVal = "0";
        memoryVal = "";
        currentOp = null;
        resetOnNextInput = false;
    } else if (action === 'DEL') {
        if (currentVal.length > 1) {
            currentVal = currentVal.slice(0, -1);
        } else {
            currentVal = "0";
        }
    } else if (action === '%') {
        currentVal = (parseFloat(currentVal) / 100).toString();
    }
    refreshDisplay();
}

// ADVANCED SCIENTIFIC ENGINE PARSER
function pressSci(fn) {
    let inputNum = parseFloat(currentVal);
    if (isNaN(inputNum)) return;

    switch (fn) {
        case 'sin': currentVal = Math.sin(inputNum).toString(); break;
        case 'cos': currentVal = Math.cos(inputNum).toString(); break;
        case 'tan': currentVal = Math.tan(inputNum).toString(); break;
        case 'sqrt':
            if (inputNum < 0) { alert("Invalid Input for Square Root"); return; }
            currentVal = Math.sqrt(inputNum).toString();
            break;
        case 'log':
            if (inputNum <= 0) { alert("Invalid Input for Log"); return; }
            currentVal = Math.log10(inputNum).toString();
            break;
        case 'ln':
            if (inputNum <= 0) { alert("Invalid Input for Ln"); return; }
            currentVal = Math.log(inputNum).toString();
            break;
        case 'pow': currentVal = Math.pow(inputNum, 2).toString(); break;
        case 'exp': currentVal = Math.pow(inputNum, 3).toString(); break;
        case 'pi': currentVal = Math.PI.toString(); break;
        case 'e': currentVal = Math.E.toString(); break;
        case 'abs': currentVal = Math.abs(inputNum).toString(); break;
        case 'fact': currentVal = factorial(inputNum).toString(); break;
    }
    resetOnNextInput = true;
    refreshDisplay();
}

// Factorial helper formula logic
function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) return "Error";
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
}

// CORE STANDARD EVALUATION MACHINE
function executeCalculation() {
    if (currentOp === null || memoryVal === "" || currentVal === "") return;

    let res = 0;
    const a = parseFloat(memoryVal);
    const b = parseFloat(currentVal);

    switch (currentOp) {
        case "+": res = a + b; break;
        case "-": res = a - b; break;
        case "*": res = a * b; break;
        case "/":
            if (b === 0) { alert("Division by zero error"); pressAction('AC'); return; }
            res = a / b;
            break;
        default: return;
    }

    currentVal = parseFloat(res.toFixed(10)).toString(); // Sanitizes decimal float noise
    currentOp = null;
    memoryVal = "";
    resetOnNextInput = true;
    refreshDisplay();
}

// VIEW SYNCHRONIZER
function refreshDisplay() {
    outputDisplay.textContent = currentVal === "" ? "0" : currentVal;
    if (currentOp !== null) {
        let opGlyph = currentOp === '*' ? '×' : currentOp === '/' ? '÷' : currentOp;
        historyDisplay.textContent = `${memoryVal} ${opGlyph}`;
    } else {
        historyDisplay.textContent = "";
    }
}