type User = {
  name: string;
  age: number;
  readonly id?: number;
};

const user1: User = {
  name: "Naveen",
  age: 21,
  id: 1,
};

// user1.id = 10; cannnot assign (readOnly)

// with primitives
type ID = string | number;
const emailId: ID = "naveen@gmail.com";
const productId: ID = 123;

// difference between interface and type
// 1) Interfaces can be extended, types can not be extended

interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}

// 2) Same interfaces are merged

interface Student {
  name: string;
}

interface Student {
  rollNo: number;
}

const s1: Student = {
  name: "Naveen",
  rollNo: 53,
};

// Use interfaces for object shapes
// type aliases for intersections/unions
