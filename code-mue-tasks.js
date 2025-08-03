/*
Уровень 2.5 номер 2 
let str = 'abcdefg';
let res = [];
let counter = 0;
res = str.split('').filter((_, i) => {
    if(counter < 2) {
        counter++;
        return true;
    } else {
        counter = 0;
        return false;
    }
}).join('')

console.log(res);

Уровень 3.2 номер 2. 
let res = 0;
let position = 4;
res = arr1.filter((_, i) => {
    if(position === i) {
        position += 5;
        return false;
    } else {
        return true;
    }
})

console.log(res);
*/

/*
Уровень 2.6 номер 3
let str = '1234567';
let counter = 0;
for(i = str.length; i > 0; i--) {
    if(counter < 3) {
        counter++;
        res.push(str[i - 1]);
    } else {
        counter = 1;
        res.push(' ');
        res.push(str[i - 1]);
    }
}

/*
Уровень 2.9 номер 1
const number = 123456;
const str = number.toString();

let sum = 0;

for (let i = 0; i < str.length; i += 2) {
    const pair = str[i] + str[i + 1];
    sum += parseInt(pair);
}

console.log(sum);

*/

/*
Уровень 3.3 номер 3 (Задача на полиндром с учетом регистра букв)
let str = 'ТаРтРаТ';
let res = '';
res = str.split('').every((el, i) => {
    if(el.toLowerCase() === str[str.length - 1 - i].toLowerCase()) {
        console.log(el, i);
        return true;
    } else {
        return false;
    }
})


console.log(res);
*/

//Task
// const companies = {
//   company1: {
//     marketing: ["Alice", "Bob"],
//     sales: ["Charlie", "Dave"],
//   },
//   company2: {
//     hr: ["Eve", "Frank"],
//     it: ["Grace", "Hank"],
//   },
//   company3: {
//     support: ["Ivy", "Jack"],
//   },
// };

// function getAllEmployees(companies) {
//   return Object.values(companies)
//     .flatMap((el) => Object.values(el))
//     .flatMap((el) => el);
// }

/* Answer:
    [
        ['Alice', 'Bob'], ['Charlie', 'Dave'],
        ['Eve', 'Frank'], ['Grace', 'Hank'],
        ['Ivy', 'Jack']
    ]
*/

// console.log(getAllEmployees(companies));

//Task
// const people = [
//     {
//         name: 'Alex',
//         city: 'Moscow',
//     },
//     {
//         name: 'Ivan',
//         city: 'Moscow',
//     },
//     {
//         name: 'Joe',
//         city: 'New York'
//     },
//     {
//         name: 'Johan',
//         city: 'Berlin'
//     }
// ]

// const groupByCity = (array) => {
//     return array.reduce((acc, {name, city}) => {
//         acc[city] ? acc[city].push(name) : acc[city] = [name];
//         return acc;
//     }, {})
// }

// console.log(groupByCity(people));

// Уровень 3.5 Задача 6

// let num = 12345

// function divide(num) {
//     let divider = '-'
//     return divider + num.toString().split('').join(divider) + divider;
// }

// console.log(divide(num));

// Уровень 3.5 Задача 7

// let obj = {
// 	1: {
// 		1: {
// 			1: 111,
// 			2: 112,
// 			3: 113,
// 		},
// 		2: {
// 			1: 121,
// 			2: 122,
// 			3: 123,
// 		},
// 	},
// 	2: {
// 		1: {
// 			1: 211,
// 			2: 212,
// 			3: 213,
// 		},
// 		2: {
// 			1: 221,
// 			2: 222,
// 			3: 223,
// 		},
// 	},
// 	3: {
// 		1: {
// 			1: 311,
// 			2: 312,
// 			3: 313,
// 		},
// 		2: {
// 			1: 321,
// 			2: 322,
// 			3: 323,
// 		},
// 	},
// }

// function sum(obj) {
//     let res = 0

//     for (let value of Object.values(obj)) {
//         if (typeof value === 'object' && typeof value !== null) {
//             res += sum(value);
//         } else {
//             res += value;
//         }
//     }

//     return res;
// }

// console.log(sum(obj));
// console.log([111, 112, 113, 121, 122, 123, 211, 212, 213, 221, 222, 223, 311, 312, 313, 321, 322, 323].reduce((acc, curr) => acc + curr, 0));

// Уровень 3.6 Задача 1

// let arr = [5, 23456, 89, 123, 98765432, 7, 456789, 6543, 90, 1000000, 3, 6789, 80000000, 76, 43210];

// function filterNum(arr) {
//     return arr.filter(el => el.toString().length <= 3 ? true : false)
// }

// console.log(filterNum(arr));

// Уровень 3.6 Задача 2

// let num = 102345;

// function moreThenZero(num) {
//     return num.toString().split('').every(el => Number(el) > 0);
// }

// console.log(moreThenZero(num));

// Уровень 3.6 Задача 3

// let arr = [123, 456, 789];

// function splitNum(arr) {
//     if (!Array.isArray(arr) && typeof arr === 'number') {
//         return arr.toString().split('').map(el => +el);
//     } else {
//         return arr.map(el => {
//             return el = splitNum(el);
//         }).flatMap(el => el);
//     }
// }

// console.log(splitNum(arr));

// Уровень 3.6 Задача 4

// let data = [
// 	{
// 		1: 11,
// 		2: 12,
// 		3: 13,
// 	},
// 	{
// 		1: 21,
// 		2: 22,
// 		3: 23,
// 	},
// 	{
// 		1: 24,
// 		2: 25,
// 		3: 26,
// 	},
// ];

// function sum(data) {
//     let res = 0;
//     if (!Array.isArray(data) && typeof data === 'object' && typeof data !== null) {
//         return Object.values(data).reduce((acc, curr) => acc + curr, 0);
//     } else {
//         data.forEach(el => {
//             res += sum(el)
//         })
//     }

//     return res;
// }

// console.log(sum(data));

// Уровень 3.7 Задача 9

// let data = [
// 	{
// 		1: [1, 2, 3],
// 		2: [1, 2, 3],
// 		3: [1, 2, 3],
// 	},
// 	{
// 		1: [1, 2, 3],
// 		2: [1, 2, 3],
// 		3: [1, 2, 3],
// 	},
// 	{
// 		1: [1, 2, 3],
// 		2: [1, 2, 3],
// 		3: [1, 2, 3],
// 	},
// ];

// function sum(data) {
//     /*
//     Решение 1
//     return data.flatMap(el => Object.values(el))
//         .flatMap(el => el)
//         .reduce((acc, curr) => acc + curr, 0);
//     */

//     /*
//     Решение 2
//     let res = 0;

//     if (!Array.isArray(data) && typeof data === 'object' && data !== null) {
//         for (let key in data) {
//             res += data[key].reduce((acc, curr) => acc + curr, 0)
//         }
//     }

//     if (Array.isArray(data)) {
//         data.forEach(el => {
//             res += sum(el);
//         })
//     }

//     return res
//     */
// }

// console.log(sum(data));

// Уровень 3.7 Задача 1
// let str = "птица, лампа, шоколад, река, зонт, компас, тишина, экран, пламя, город, ветер, облако, пальма, книга, луна, гитара, самолёт, мост, замок"

// console.log(str.split(', ').sort((a, b) => a.localeCompare(b)).join(', '));

// Уровень 3.7 Задача 2

// function dividers(num) {
//     let res = [];

//     if (num === 0) return [0];

//     for (let i = 1; i <= num; i++) {
//         if (num % i === 0) res.push(i);
//     }

//     return res;
// }

// console.log(dividers(100));

// Уровень 3.7 Задача 3

// function dividers(num1, num2) {
//     let res = [];

//     function dividerFor(num) {
//         for (let i = 1; i <= num; i++) {
//             if (num % i === 0) res.push(i);
//         }
//     }

//     dividerFor(num1);
//     dividerFor(num2);

//     return res;
// }

// console.log(dividers(100, 50));

// Уровень 3.7 Задача 4

// function checkDivider(num) {
//   if (num === 0 || num === 1) return true;
//   let count = 0;

//   for (let i = 1; i <= num; i++) {
//     if (num % i === 0) count++;
//     if (count > 2) return false;
//   }

//   return true;
// }

// console.log(checkDivider(2));

// Уровень 3.7 Задача 5

/*
let arr = [1, 312, 423, 122, 51, 123];
//Вариант 1
console.log(Math.max(...arr));
//Вариант 2
console.log(arr.toSorted((a, b) => a - b).at(-1));
*/

// Уровень 3.7 Задача 6

// let arr = [11, 2, 434, 5, 231, 1, 232, 41, 7];

// arr = arr.map((el) => {
//   let toString = el.toString();
//   if (toString.length === 1) {
//     return Number(toString + toString);
//   } else {
//     return el;
//   }
// });
// console.log(arr);

// Уровень 3.7 Задача 7

// let vowelLetters = ["а", "е", "ё", "и", "о", "у", "ы", "э", "ю", "я"];

// let str = "ауацщлй";

// let res = str
//   .split("")
//   .filter((el) => !vowelLetters.includes(el))
//   .join("");

// console.log(res);

// Уровень 3.7 Задача 8

// let str = "арбуз дыня слива баклажан капуста яблоко картошка";

// str = str
//   .split(" ")
//   .map((el) => el.replace(el[0], el[0].toUpperCase()))
//   .join(" ");

// console.log(str);

// Уровень 3.8 Задача 5

// let res = [];
// let arr = [];
// for (let i = 1; i <= 3; i++) {
//   arr.push(i);
// }

// for (let i = 0; i < 5; i++) {
//   res.push(arr);
// }

// console.log(res);

// let obj = {
//   name: "Ann",
// };

// let param = {
//   lastName: "Sme",
//   secondName: "Sli",
// };

// console.log({
//   param,
// });

// let arr = [0, 0, 0];

// console.log(arr.filter((el) => !el));
