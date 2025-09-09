let fruits = ["Apple", "Mango", "Banana"];

console.log("First Fruit:", fruits[0]);

fruits.push("Orange"); // add
console.log("After Push:", fruits);

fruits.pop(); // remove last
console.log("After Pop:", fruits);

fruits.forEach(fruit => console.log("Fruit:", fruit));
