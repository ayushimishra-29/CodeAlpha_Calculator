const display = document.getElementById("display");
const historyText = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let lastAnswer = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        if (value === "clear") {
            clearDisplay();
        } else if (value === "delete") {
            deleteLast();
        } else if (value === "=") {
            calculateResult();
        } else {
            appendValue(value);
        }
    });
});

function appendValue(value) {
    if (display.value === "Error") {
        expression = "";
        display.value = "";
    }

    expression += value;
    display.value = expression;
}

function clearDisplay() {
    expression = "";
    display.value = "";
    historyText.textContent = "";
}

function deleteLast() {
    expression = expression.slice(0, -1);
    display.value = expression;
}

function calculateResult() {
    try {
        if (expression.trim() === "") return;

        let finalExpression = expression.replace(/÷/g, "/").replace(/×/g, "*");

        let result = eval(finalExpression);

        if (result === undefined || result === null || isNaN(result)) {
            display.value = "Error";
            expression = "";
            return;
        }

        historyText.textContent = expression + " =";
        display.value = result;
        expression = result.toString();
        lastAnswer = result;
    } catch (error) {
        display.value = "Error";
        expression = "";
    }
}