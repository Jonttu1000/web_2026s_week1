const numbers = [];

for (let index = 0; index < 5; index += 1) {
  const number = Number(prompt(`Enter number ${index + 1}:`));
  numbers.push(number);
}

console.log('Numbers:', numbers);

const searchNumber = Number(prompt('Enter a number to search:'));
const isFound = numbers.includes(searchNumber);
const result = document.querySelector('#result');

if (isFound) {
  result.textContent = `Number ${searchNumber} is found in the array.`;
} else {
  result.textContent = `Number ${searchNumber} is not found in the array.`;
}

console.log(result.textContent);

numbers.pop();
console.log('Updated numbers:', numbers);

numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);
console.log('Sorted numbers:', numbers);
