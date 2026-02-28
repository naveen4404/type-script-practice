// primitives
let name: string = "Naveen";
let age : number = 21;
let isValid: boolean = true;


// Arrays
let numbers : number[] = [1,2,3,4,5];
let names : string[] = ["Naveen", "Ram"];


// tuple
let pair : [string, number] = ["Naveen", 21];
console.log(pair);

// enum
enum Color{
    Red,
    Blue,
    Pink
}

let color : Color = Color.Blue;
console.log(color);

// any (when the type is not known, avoid if possible)
let anyVariable : any = 21;
anyVariable = "Naveen";

// unknown (safer than any)
let unknownVariable : unknown = 21;
unknownVariable = "Naveen"

// function
function sayHello(name : string) : void{
    console.log(`Hello ${name}`);
}
sayHello("Naveen");

// null and undefined

let nullvariable : null = null;
let undefinedVariable : undefined = undefined;