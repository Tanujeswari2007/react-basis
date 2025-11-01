function calculate(op) {
  const input1 = parseFloat(document.getElementById('input1').value);
  const input2 = parseFloat(document.getElementById('input2').value);
  const resultEl = document.getElementById('result');

  if (isNaN(input1) || isNaN(input2)) {
    resultEl.textContent = 'Result: Invalid input';
    return;
  }

  let result;
  switch (op) {
    case 'add':
      result = input1 + input2;
      break;
    case 'subtract':
      result = input1 - input2;
      break;
    case 'multiply':
      result = input1 * input2;
      break;
    case 'divide':
      result = input2 !== 0 ? input1 / input2 : 'Cannot divide by zero';
      break;
  }

  resultEl.textContent = 'Result: ' + result;
}

function resetInputs() {
  document.getElementById('input1').value = '';
  document.getElementById('input2').value = '';
}

function resetResult() {
  document.getElementById('result').textContent = 'Result: ';
}
