function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2) {
    return num2 - num1;
}

function multiply(num1, num2) { 
    return num1 * num2;
}

function divide(numerator, denominator) {
    if(denominator === 0) {
        Alert('Error! Cannot divide by zero');
        return;
    }
    return numerator / denominator;
}

let num1 = 0;
let num2 = 0;
let operator = '';

function operate(operator, num1, num2) {
    switch(operator) {
        case '+':
            return add(num1, num2);
        case '-':
            return subtract(num1, num2);
        case '*':
            return multiply(num1, num2);
        case '/':
            return divide(num1, num2);
    }
}

const display = document.querySelector("#screen");
const calculatorButtons = document.querySelectorAll(".btn");

calculatorButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            switch(e.target.textContent) {
                case 'DEL':
                    display.textContent = display.textContent.slice(0, -1);
                    break;
                case 'C':
                    display.textContent = "";
                    break;
                case '=':
                    alert(num1 + num2);
                    break;
                default:
                    display.textContent += e.target.textContent;
            }
    });
});