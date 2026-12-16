const numbers = [];
let input = prompt("Enter a number, or type 'done' to finish:");

while (input !== null && input.toLowerCase() !== 'done') {
  const number = Number(input);

  if (input.trim() !== '' && Number.isFinite(number)) {
    numbers.push(number);
  } else {
    alert('Please enter a valid number, done, or cancel.');
  }

  input = prompt("Enter a number, or type 'done' to finish:");
}

const evenNumbers = [];

for (const number of numbers) {
  if (number % 2 === 0) {
    evenNumbers.push(number);
  }
}

const evenNumberText = evenNumbers.length === 0 ? 'None' : evenNumbers.join(', ');
document.querySelector('#result').textContent =
  `Even numbers: ${evenNumberText}. The program has ended.`;
