let num = "10";

// Solution One
console.log(+num + +num);

// Solution Two
console.log(Number(num++) + Number(--num));

// Solution Three
console.log(num - -num);

// Solution Four
console.log(num / (true + false) + num / (true + false));