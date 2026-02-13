let numbers = [1,2,3,4,5,];
console.log(numbers);

numbers.push(6)
console.log(numbers);

numbers.shift()
console.log(numbers);

const number = numbers.filter(num => num % 2 === 0 )
console.log(number);

const result = numbers.map(numbers => numbers * 5)
console.log(result);

 let sum = 0; 
numbers.forEach(function(num){
  sum += num;
});
 
const average = sum / numbers.length;
console.log(average);

numbers.sort((a, b) => a - b);
console.log(numbers);


const famous = [
    { name: "Билли Айлиш", age: 24, role: "singer" },
    { name: "Селена Гомес", age: 25, role: "singer" },
    { name: "Роналдо", age: 41, role: "footballer"},
    { name: "Тейлор Свифт" , age: 36, role: "singer"},
    { name: "Илон Маск ", age:55 , role: "entrepreneur" },
    { name:  "Барака Абама" , age: 65, role: "politician"},
    { name: "Бред Пит" , age: 62, role: "actor" },
    { name: "Ариана Гранде" , age: 33, role: "singer "},
    { name: "Джони Деп", age: 63, role: "actor" },
    { name: "Риана" , age: 12, role: "singer "},
];
const names = famous.map(person => person.name);
console.log(names);

const celebrity = famous.map(person => `${person.name} is a ${person.role}`);
console.log(celebrity);
const ages = famous.map(person => person.age);

const maxAge = Math.max(...ages);
const minAge = Math.min(...ages);
const ageDifference = maxAge - minAge;

const oldest = famous.find(person => person.age === maxAge);
const youngest = famous.find(person => person.age === minAge);

console.log( oldest);
console.log( youngest);
console.log(ageDifference);

const young = famous.filter(person => person.age < 18 );
console.log( young);

const older = famous.filter(person => person.age > 20);
console.log( older);
 





  