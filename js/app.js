function sayName(name) {
    console.log(`Привет, ${name}!`);
}




const square = num => num * num;




const compare = (a, b) => a > b ? a : b;




const sumArray = arr => arr.reduce((sum, n) => sum + n, 0);




function greetUser(name, age) {
    if (age < 18) {
        return `Привет, ${name}! Доступ ограничен.`;
    } else {
        return `Добро пожаловать, ${name}!`;
    }
}




function calculate(a, b, callback) {
    const result = a + b;
    callback(result);
}




const filterAdults = users => {
    return users.filter(user => user.age >= 18);
};

const users = [
    { name: "Аня", age: 17 },
    { name: "Иван", age: 21 },
    { name: "Вика", age: 19 }
];