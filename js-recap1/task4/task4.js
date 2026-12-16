const input = prompt('Enter your assessment score (0-100):');
const result = document.querySelector('#result');

if (input === null || input.trim() === '' || !Number.isFinite(Number(input))) {
  result.textContent = 'Please enter a valid score from 0 to 100.';
} else {
  const score = Number(input);
  let grade;

  if (score < 0 || score > 100) {
    result.textContent = 'The score must be from 0 to 100.';
  } else {
    if (score <= 39) {
      grade = 0;
    } else if (score <= 51) {
      grade = 1;
    } else if (score <= 63) {
      grade = 2;
    } else if (score <= 75) {
      grade = 3;
    } else if (score <= 87) {
      grade = 4;
    } else {
      grade = 5;
    }

    result.textContent = `Your grade is ${grade}.`;
  }
}
