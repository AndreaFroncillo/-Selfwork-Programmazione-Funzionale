const add = (a, b) => a + b;

const multiply = (a, b) => a * b;

const subtract = (a, b) => Math.max(a,b) - Math.min(a,b);

const divide = (a, b) => {
    const maxNumber = Math.max(a, b);
    const minNumber = Math.min(a, b);

    if (minNumber === 0) {
        return "Indefinito";
    }

    return Math.round(maxNumber / minNumber);
};

const calculate = (a, b, operation) => operation(a, b);

let x = 5;
let y = 10;

console.log(add(x, y));
console.log(multiply(x, y));
console.log(subtract(x, y));
console.log(divide(x, y));
console.log(calculate(10, 20, add));
