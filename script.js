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

const num1 = 0;
const num2 = 0;
const operator = '';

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