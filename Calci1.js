document.getElementById("Calculate").addEventListener("click", calculate);

function calculate() {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const operator = document.getElementById('operator').value;
  const resultElement = document.getElementById('result');
  let result = 0;

  // Smooth fade-in effect
  resultElement.style.opacity = "0";

  // Validate inputs
  if (isNaN(num1) || isNaN(num2)) {
    resultElement.textContent = "Result: Invalid input!";
    resultElement.style.color = "red";
    fadeIn(resultElement);
    return;
  }

  switch (operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        resultElement.textContent = "Result: Cannot divide by 0!";
        resultElement.style.color = "red";
        fadeIn(resultElement);
        return;
      }
      result = num1 / num2;
      break;
    default:
      resultElement.textContent = "Result: Invalid operator!";
      resultElement.style.color = "red";
      fadeIn(resultElement);
      return;
  }

  resultElement.textContent = `Result: ${result}`;
  resultElement.style.color = "green";
  fadeIn(resultElement);
}

// Small animation for result text
function fadeIn(element) {
  element.style.transition = "opacity 0.4s ease-in-out";
  setTimeout(() => {
    element.style.opacity = "1";
  }, 50);
}
