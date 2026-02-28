let user: {
  name: string;
  age: number;
} = {
  name: "Naveen",
  age: 21,
};

console.log(user);
// But the above code looks messy

// interface
interface User {
  name: string;
  age: number;
  email?: string;
}

let user2: User = {
  name: "Naveen",
  age: 21,
};

console.log(user2);
