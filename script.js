const display = document.querySelector('#display');
const keys = document.querySelector('.keys');

let expression = '';
let resultShown = false;

function getDisplayExpression() {
  return expression || '0';
}

function updateDisplay() {
  display.textContent = getDisplayExpression();
  display.title = getDisplayExpression();
}

function isOperator(character) {
  return ['+', '-', '×', '÷'].includes(character);
}

function getLastNumber() {
  const parts = expression.split(/[+\-×÷]/);
  return parts[parts.length - 1] || '';
}

function inputNumber(number) {
  if (resultShown) {
    expression = '';
    resultShown = false;
  }

  const lastNumber = getLastNumber();
  if (number === '.' && lastNumber.includes('.')) return;

  if (number === '.') {
    expression += lastNumber === '' ? '0.' : '.';
  } else if (lastNumber === '0' && number !== '0') {
    expression = expression.slice(0, -1) + number;
  } else if (lastNumber === '0' && number === '0') {
    return;
  } else {
    expression += number;
  }

  updateDisplay();
}

function chooseOperator(operator) {
  if (expression === '') {
    if (operator !== '-') return;
    expression = '-';
    resultShown = false;
    updateDisplay();
    return;
  }

  if (resultShown) resultShown = false;

  const lastCharacter = expression.slice(-1);
  if (isOperator(lastCharacter)) {
    expression = expression.slice(0, -1) + operator;
  } else {
    expression += operator;
  }

  updateDisplay();
}

function formatResult(result) {
  return String(Number.isFinite(result) ? Number(result.toFixed(10)) : result);
}

function calculateExpression(value) {
  const sanitizedExpression = value.replaceAll('×', '*').replaceAll('÷', '/');
  const result = Function(`"use strict"; return (${sanitizedExpression});`)();
  return formatResult(result);
}

function clearCalculator() {
  expression = '';
  resultShown = false;
  updateDisplay();
}

function backspace() {
  if (resultShown) {
    clearCalculator();
    return;
  }

  expression = expression.slice(0, -1);
  updateDisplay();
}

function showResult() {
  if (expression === '' || isOperator(expression.slice(-1))) return;

  const result = calculateExpression(expression);
  expression = result === 'Infinity' || result === '-Infinity' || result === 'NaN' ? 'Error' : result;
  resultShown = true;
  updateDisplay();
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.number) inputNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action === 'clear') clearCalculator();
  if (button.dataset.action === 'backspace') backspace();
  if (button.dataset.action === 'equals') showResult();
});
