a = 10;

console.log("a = ", a, " - ", typeof(a));

a = "Hello World";

console.log("a = ", a, " - ", typeof(a));

// define constant

try {
    MAX = 100;
    console.log(MAX);
} catch (error) {
    console.log("=> ERR: ", err.message);
}

// define variable

var b = 99;
console.log("Global variable ", b);

function show_variable() {
    console.log(b);
    int c = 100;
    console.log("Local variable ", c);
}

show_variable();

// console.log(c); // ERR: c is not defined

//define object

let obj = [
    1,
    2.5,
    {
        id: 99,
        name: 'Product',
    },
    [1, 2, 3, 4, 5]
];

console.log(`Object obj = ${obj}`);
