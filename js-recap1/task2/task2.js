const x1Input = prompt('Enter x1:');
const y1Input = prompt('Enter y1:');
const x2Input = prompt('Enter x2:');
const y2Input = prompt('Enter y2:');
const result = document.querySelector('#result');
const coordinates = [x1Input, y1Input, x2Input, y2Input];

if (coordinates.some((value) => value === null || value.trim() === '' || !Number.isFinite(Number(value)))) {
  result.textContent = 'Please enter valid coordinates.';
} else {
  const x1 = Number(x1Input);
  const y1 = Number(y1Input);
  const x2 = Number(x2Input);
  const y2 = Number(y2Input);
  const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

  result.textContent = `The distance between the points is ${distance}.`;
}
