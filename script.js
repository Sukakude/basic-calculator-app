function add(num1, num2){
    return Number(num1) + Number(num2);
}

function subtract(num1, num2) {
    return Number(num2) - Number(num1);
}

function multiply(num1, num2) { 
    return Number(num1) * Number(num2);
}

function divide(numerator, denominator) {
    if(denominator === 0) {
        Alert('Error! Cannot divide by zero');
        return;
    }
    return Number(numerator) / Number(denominator);
}

let num1 = null;
let num2 = null;
let operator = '';

function operate(operator, num1, num2) {
    switch(operator) {
        case '+':
            return add(num1, num2);
        case '-':
            return subtract(num1, num2);
        case 'x':
            return multiply(num1, num2);
        case '/':
            return divide(num1, num2);
    }
}

const display = document.querySelector("#screen");
const lowerDisplay = document.querySelector(".output");
const calculatorButtons = document.querySelectorAll(".btn");
const operators = ['+', '-', '/', 'x', '='];

calculatorButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            switch(e.target.textContent) {
                case 'DEL':
                    display.textContent = display.textContent.slice(0, -1);
                    break;
                case 'C':
                    display.textContent = "";
                    lowerDisplay.textContent = "";
                    break;
                case '=':
                    update(display.textContent)
                    lowerDisplay.textContent += display.textContent;
                    display.textContent = operate(operator, num1, num2);
                    // num1 = num2 = null;
                    break;
                case '+':
                    update(display.textContent, e.target.textContent);
                    lowerDisplay.textContent = display.textContent + e.target.textContent;
                    display.textContent = "";
                case '-':
                    update(display.textContent, e.target.textContent);
                    lowerDisplay.textContent = display.textContent + e.target.textContent;
                    display.textContent = "";
                case 'x':
                    update(display.textContent, e.target.textContent);
                    lowerDisplay.textContent = display.textContent + e.target.textContent;
                    display.textContent = "";
                
                default:
                    display.textContent += operators.includes(e.target.textContent) ? '' : e.target.textContent;
            }
    });
});

function update(num, o = null) {
    operator = o ? o : operator;
    if(num1 === null) num2 = num;
    num1 = num;
}