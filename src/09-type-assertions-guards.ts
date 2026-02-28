// Type assertions
let someValue: unknown = "This is a string";
let strLength1: number = (someValue as string).length;

let strLength2: number = (<string>someValue).length;

// Type guards
function isString(value: unknown): value is string {
  return typeof value === "string";
}

// value is string is called as type predicate, if it is true typescript takes the value as string
// automatically narrows the type

// function sayHello(value: unknown): string {
//   if (typeof value === "string") {
//     return value.toUpperCase();
//   }
//   return "Hello";
// }

function processValue(value: string | number): void {
  if (isString(value)) {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}
processValue(4);

// instanceOf type guard
class Dog {
  bark() {
    console.log("Barking..");
  }
}

class Cat {
  meow() {
    console.log("Meow Meow Meow..");
  }
}

function makeSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}

makeSound(new Dog());
