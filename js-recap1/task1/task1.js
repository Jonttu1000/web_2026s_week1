const input = prompt('Enter a temperature in Celsius:');
const result = document.querySelector('#result');

if (input === null || input.trim() === '' || !Number.isFinite(Number(input))) {
  result.textContent = 'Please enter a valid temperature.';
} else {
  const celsius = Number(input);
  const fahrenheit = (celsius * 9) / 5 + 32;
  const kelvin = celsius + 273.15;

  result.textContent = `${celsius} C is ${fahrenheit} F and ${kelvin} K.`;
}
