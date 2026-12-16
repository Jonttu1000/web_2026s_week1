const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi'];

console.log('Fruits:', fruits);
console.log('Length of fruits:', fruits.length);
console.log('Element at index 2:', fruits[2]);
console.log('Last fruit:', fruits[fruits.length - 1]);

const vegetables = [];

for (let index = 0; index < 3; index += 1) {
  const vegetable = prompt(`Enter vegetable ${index + 1}:`);
  vegetables.push(vegetable);
}

console.log('Vegetables:', vegetables);
console.log('Length of vegetables:', vegetables.length);
