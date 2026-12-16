function sortArray(numbers, order) {
  const sortedNumbers = numbers.slice();

  if (order === 'asc') {
    return sortedNumbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);
  }

  if (order === 'desc') {
    return sortedNumbers.sort((firstNumber, secondNumber) => secondNumber - firstNumber);
  }

  console.error('Order must be "asc" or "desc".');
  return [];
}

const firstNumbers = [5, 2, 8, 1, 9];
const secondNumbers = [12, 4, 7, 3];

console.log('First array ascending:', sortArray(firstNumbers, 'asc'));
console.log('First array descending:', sortArray(firstNumbers, 'desc'));
console.log('Second array ascending:', sortArray(secondNumbers, 'asc'));
console.log('Second array descending:', sortArray(secondNumbers, 'desc'));
