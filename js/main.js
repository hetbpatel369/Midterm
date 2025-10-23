const setTheme = (theme) => {
  document.documentElement.setAttribute('data-bs-theme', theme);
  localStorage.setItem('theme', theme);
};

const loadTheme = () => {
  const storedTheme = localStorage.getItem('theme');
  setTheme(storedTheme || 'dark');
};

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();

  document.querySelectorAll('[data-bs-theme-value]').forEach(button => {
    button.addEventListener('click', () => {
      const theme = button.getAttribute('data-bs-theme-value');
      setTheme(theme);
    });
  });
});

function calculatePower() {
  const inputElement = document.getElementById('numberInput');
  const outputElement = document.getElementById('output');

  const inputVal = inputElement.value;

  if (inputVal === '') {
    outputElement.textContent = 'Please enter a number.';
    return;
  }

  const input = parseInt(inputVal);

  if (isNaN(input)) {
    outputElement.textContent = 'Please enter a valid number.';
    return;
  }

  if (input < 0) {
    outputElement.textContent = 'Factorial is not defined for negative numbers.';
    return;
  }

  if (input === 0) {
    outputElement.textContent = '0! = 1';
    return;
  }

  if (input > 100) { 
     outputElement.textContent = 'Number is too large to calculate.';
     return;
  }

  let result = 1n; 
  
  for (let i = 1n; i <= BigInt(input); i++) {
    result = result * i;
  }

  outputElement.textContent = `${input}! = ${result.toString()}`;
}