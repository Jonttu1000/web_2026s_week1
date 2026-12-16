const input = prompt('Enter a positive integer:');
const result = document.querySelector('#result');
const number = Number(input);

if (input === null || !Number.isInteger(number) || number < 1) {
  result.textContent = 'Please enter a positive integer.';
} else {
  let sum = 0;

  for (let currentNumber = 1; currentNumber <= number; currentNumber += 1) {
    sum += currentNumber;
  }

  result.textContent = `The sum from 1 to ${number} is ${sum}.`;
}
