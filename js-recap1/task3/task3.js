const firstInput = prompt('Enter the first side length:');
const secondInput = prompt('Enter the second side length:');
const thirdInput = prompt('Enter the third side length:');
const result = document.querySelector('#result');
const sides = [firstInput, secondInput, thirdInput];

if (sides.some((value) => value === null || value.trim() === '' || !Number.isFinite(Number(value)))) {
  result.textContent = 'Please enter three valid side lengths.';
} else {
  const firstSide = Number(firstInput);
  const secondSide = Number(secondInput);
  const thirdSide = Number(thirdInput);

  if (
    firstSide <= 0 ||
    secondSide <= 0 ||
    thirdSide <= 0 ||
    firstSide + secondSide <= thirdSide ||
    firstSide + thirdSide <= secondSide ||
    secondSide + thirdSide <= firstSide
  ) {
    result.textContent = 'These side lengths do not form a triangle.';
  } else if (firstSide === secondSide && secondSide === thirdSide) {
    result.textContent = 'The triangle is equilateral.';
  } else if (firstSide === secondSide || firstSide === thirdSide || secondSide === thirdSide) {
    result.textContent = 'The triangle is isosceles.';
  } else {
    result.textContent = 'The triangle is scalene.';
  }
}
