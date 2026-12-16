function sortArray(numbers) {
  return numbers.slice().sort((firstNumber, secondNumber) => firstNumber - secondNumber);
}

const originalNumbers = [5, 2, 8, 1, 9];
const sortedNumbers = sortArray(originalNumbers);

console.log('Original array:', originalNumbers);
console.log('Sorted array:', sortedNumbers);
