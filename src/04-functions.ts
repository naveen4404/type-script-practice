//Basic function with types
function add(a: number, b: number): number {
  return a + b;
}

//Optional parameters
function greet(name: string, greeting?: string): string {
  if (greeting) {
    return `${greeting} ${name}!`;
  }
  return `Hello ${name}!`;
}
console.log(greet("Naveen"));

//Default parameters
function multiply(a: number, b: number = 1): number {
  return a * b;
}
console.log(multiply(5));

// Rest parameters
function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4, 5));

// Arrow functions
const divide = (a: number, b: number): number => a / b;

// Function type

let calculate: (x: number, y: number) => number;
calculate = add;
