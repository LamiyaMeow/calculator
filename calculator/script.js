function add(a, b) { return a + b; }
function substruct(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b == 0 ? 'ERROR' : a / b; }

function operate(a, b, operator) {
  a = +a;
  b = +b;
  switch (operator) {
    case '+': return add(a, b);
    case '-': return substruct(a, b);
    case '*': return multiply(a, b);
    case '/': return divide(a, b);
  }
}

let displayDiv = document.querySelector('.display');
displayDiv.textContent = '';

let firstNumber = '';
let secondNumber = '';
let operator = '';
let result = null;

let justEvaluated = false;
let errorState = false;

let operators = ['+', '-', '*', '/'];
let buttons = document.querySelectorAll("button");

function display(text) {
  displayDiv.textContent = text;
}

function clearAll() {
  firstNumber = '';
  secondNumber = '';
  operator = '';
  result = null;
  justEvaluated = false;
  errorState = false;
  display('');
}

for (let btn of buttons) {
  btn.addEventListener('click', (e) => {
    let entered = e.target.textContent;

    if (!firstNumber && operators.includes(entered)) { return; }

  
    if (entered === 'C') {
      clearAll();
      return;
    }

    if (errorState) return;  


    if (entered === '=') {
      if (firstNumber && operator && secondNumber) {
        let r = operate(firstNumber, secondNumber, operator);

        if (r === 'ERROR') {
          display("Nice try :)");
          errorState = true;
          return;
        }

        result = Math.round(r * 100000) / 100000;
        display(result);

        firstNumber = String(result);
        secondNumber = '';
        operator = '';
        justEvaluated = true;
      }
      return;
    }


    if (operators.includes(entered)) {

      if (operator && !secondNumber) {
        operator = entered; // 
        display(firstNumber + operator);
        return;
      }

   
      if (firstNumber && operator && secondNumber) {
        let r = operate(firstNumber, secondNumber, operator);

        if (r === 'ERROR') {
          display("Nice try :)");
          errorState = true;
          return;
        }

        result = Math.round(r * 100000) / 100000;
        firstNumber = String(result);
        secondNumber = '';
        operator = entered;
        display(firstNumber + operator);
        return;
      }


      operator = entered;
      display(firstNumber + operator);
      return;
    }


    if (justEvaluated) {

      firstNumber = entered;
      secondNumber = '';
      operator = '';
      justEvaluated = false;
      display(firstNumber);
      return;
    }


    if (!operator) {
      firstNumber += entered;
      display(firstNumber);
      return;
    }


    secondNumber += entered;
    display(firstNumber + operator + secondNumber);
  });
}
