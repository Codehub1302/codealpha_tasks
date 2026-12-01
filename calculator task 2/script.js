const currentDisplay = document.getElementById("current-display");
const previousDisplay = document.getElementById("previous-display");

let currentValue = "";
let previousValue = "";
let operation = null;

function updateDisplay() {
    currentDisplay.textContent = currentValue || "0";

    if (operation) {
        previousDisplay.textContent = `${previousValue} ${operation}`;
    } else {
        previousDisplay.textContent = "";
    }
}

function addNumber(number) {
    if (number === "." && currentValue.includes(".")) {
        return;
    }

    if (number === "." && currentValue === "") {
        currentValue = "0.";
    } else {
        currentValue += number;
    }

    updateDisplay();
}

function chooseOperation(selectedOperation) {
    if (currentValue === "" && previousValue === "") {
        return;
    }

    if (currentValue !== "" && previousValue !== "") {
        calculate();
    }

    if (currentValue !== "") {
        previousValue = currentValue;
        currentValue = "";
    }

    operation = selectedOperation;
    updateDisplay();
}

function calculate() {
    if (previousValue === "" || currentValue === "" || !operation) {
        return;
    }

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);

    let result;

    switch (operation) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "−":
            result = firstNumber - secondNumber;
            break;

        case "×":
            result = firstNumber * secondNumber;
            break;

        case "÷":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operation = null;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    result = Math.round(result * 100000000) / 100000000;

    currentValue = result.toString();
    previousValue = "";
    operation = null;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "";
    previousValue = "";
    operation = null;

    updateDisplay();
}

function deleteNumber() {
    currentValue = currentValue.slice(0, -1);
    updateDisplay();
}

function percentage() {
    if (currentValue !== "") {
        currentValue = (parseFloat(currentValue) / 100).toString();
        updateDisplay();
    }
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        addNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operation]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });
});

document.querySelector('[data-action="calculate"]').addEventListener("click", calculate);

document.querySelector('[data-action="clear"]').addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]').addEventListener("click", deleteNumber);

document.querySelector('[data-action="percentage"]').addEventListener("click", percentage);


// Keyboard Support
document.addEventListener("keydown", event => {

    if (event.key >= "0" && event.key <= "9") {
        addNumber(event.key);
    }

    else if (event.key === ".") {
        addNumber(".");
    }

    else if (event.key === "+") {
        chooseOperation("+");
    }

    else if (event.key === "-") {
        chooseOperation("−");
    }

    else if (event.key === "*") {
        chooseOperation("×");
    }

    else if (event.key === "/") {
        event.preventDefault();
        chooseOperation("÷");
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteNumber();
    }

    else if (event.key === "Escape") {
        clearCalculator();
    }

    else if (event.key === "%") {
        percentage();
    }
});