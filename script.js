const display = document.querySelector('#display');
const keys = document.querySelector('.keys');

let currentValue = '0';
let storedValue = null;
let pendingOperator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(number) {
  if (shouldResetDisplay) {
    currentValue = number === '.' ? '0.' : number;
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (number === '.' && currentValue.includes('.')) return;
  currentValue = currentValue === '0' && number !== '.' ? number : currentValue + number;
  updateDisplay();
}

function calculate(firstValue, secondValue, operator) {
  const first = Number(firstValue);
  const second = Number(secondValue);

  switch (operator) {
    case '+': return first + second;
    case '-': return first - second;
    case '×': return first * second;
    case '÷': return second === 0 ? 'Error' : first / second;
    default: return second;
  }
}

function chooseOperator(operator) {
  if (pendingOperator && !shouldResetDisplay) {
    const result = calculate(storedValue, currentValue, pendingOperator);
    currentValue = String(Number.isFinite(result) ? Number(result.toFixed(10)) : result);
    storedValue = currentValue;
    updateDisplay();
  } else {
    storedValue = currentValue;
  }

  pendingOperator = operator;
  shouldResetDisplay = true;
}

function clearCalculator() {
  currentValue = '0';
  storedValue = null;
  pendingOperator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function showResult() {
  if (!pendingOperator || shouldResetDisplay) return;

  const result = calculate(storedValue, currentValue, pendingOperator);
  currentValue = String(Number.isFinite(result) ? Number(result.toFixed(10)) : result);
  storedValue = null;
  pendingOperator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.number) inputNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action === 'clear') clearCalculator();
  if (button.dataset.action === 'equals') showResult();
});
