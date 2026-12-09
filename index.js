const str1 = "Hello, World!";   

// console.log(str1.toUpperCase());
// console.log(str1.toLowerCase());
// console.log(str1.indexOf("W"));
// console.log(str1.slice(7, 12));
// console.log(str1.replace("World", "JavaScript"));
// console.log(str1.localeCompare("Hello, World!"));

// let Myobject = {
//     name: "John",
//     age: 30,
//     city: "New York"
// };  

// console.log( Myobject);
// console.log(Myobject.name);

// console.log(`My Name is ${Myobject.name} and I am ${Myobject.age} years old. I live in ${Myobject.city}.`);

// const myArray = [1, 2, 3, 4, 5];

// console.log(myArray.toString());
// console.log(myArray.join(" - "));

// console.log(myArray.pop());
// console.log(myArray);

// console.log("--------------------");


// console.log(myArray.push(6));
// console.log(myArray);
// console.log(myArray.shift());  
// console.log(myArray);

// console.log("--------------------"); 
// console.log(myArray.unshift(0));
//     console.log(myArray.slice(1, 4));
// console.log(myArray.splice(2, 1, 10, 11));
// console.log(myArray);
// console.log(myArray.sort((a, b) => a - b));

// randomNum = Math.floor(Math.random() * 100) + 1;
// console.log(randomNum);

// myDate = new Date();
// console.log(myDate.toString('en-IN'));
// console.log(myDate.toDateString('en-IN'));
// console.log(myDate.toLocaleDateString('en-IN'));
// console.log(myDate.toLocaleTimeString('en-IN'));

// console.log(myDate.getFullYear());

// const mySet = new Set();
// mySet.add(1);
// mySet.add(2);
// mySet.add(3);
// mySet.add(4);
// mySet.add(5);
// mySet.add(5); // Duplicate value, will not be added
// console.log(mySet);
// console.log(mySet.has(3)); // true
// console.log(mySet.size);



const myMap = new Map();
myMap.set("name", "John");
myMap.set("age", 30);
myMap.set("city", "New York");
console.log(myMap);
console.log(myMap.get("name")); // "John"
// // console.log(myMap.size); // 3
// console.log(myMap.getOrInsert("country", "USA")); // "USA"
// console.log(myMap.getOrInsertComputed("country", () => "USA2")); // "USA"
console.log(myMap.forEach((value, key) => {
    console.log(`${key}: ${value}`);
}));



// const myWeakSet = new WeakSet();
// const obj1 = { name: "John" };
// const obj2 = { name: "Jane" };
// const obj3 = { name: "Jim" };
// const obj4 = { name: "Jack" };
// myWeakSet.add(obj1);
// myWeakSet.add(obj2);
// myWeakSet.add(obj3);
// console.log(myWeakSet.has(obj1));
// console.log(myWeakSet.delete(obj2));
// console.log(myWeakSet);
// console.log(myWeakSet.add(obj4));
