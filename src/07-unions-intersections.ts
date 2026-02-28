// Union types (OR |)
type Status = "pending" | "approved" | "rejected";

function setStatus(status: Status): string {
  return `Status set to ${status}`;
}

console.log(setStatus("pending"));

type stringOrNumber = string | number;
let num: stringOrNumber = 20;

// Intersection (AND &)

interface Circle {
  radius: number;
}

interface Colorful {
  color: string;
}

type ColorfulCircle = Circle & Colorful;

let myCircle: ColorfulCircle = {
  color: "red",
  radius: 10,
};
