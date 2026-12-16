const input = prompt('Enter a positive integer:');
const table = document.querySelector('#table');
const number = Number(input);

if (input === null || !Number.isInteger(number) || number < 1) {
  table.textContent = 'Please enter a positive integer.';
} else {
  for (let rowNumber = 1; rowNumber <= number; rowNumber += 1) {
    const row = document.createElement('tr');

    for (let columnNumber = 1; columnNumber <= number; columnNumber += 1) {
      const cell = document.createElement('td');
      cell.textContent = rowNumber * columnNumber;
      row.append(cell);
    }

    table.append(row);
  }
}
