// const scores = [90, 75, 60];

// const [first, , third] = scores;

// console.log(first);
// // console.log(second);
// console.log(third);

// const person = { name: "Asha", age: 24, city: "Pune" };

// const { city, name, age } = person;

// console.log(name);
// console.log(age);
// console.log(city);

// const name = "Library";

// const book = { name: "The Hobbit", author: "Tolkien" };

// const { name: bookName } = book;

// console.log(name);
// console.log(bookName);

// const settings = { fontSize: 11, theme: "dark" };

// const { theme, fontSize = 14 } = settings;

// console.log(fontSize);

// const person = {
//     name: "Asha",
//     address: {
//         city: "Pune",
//         pin: "411001",
//     },
// };

// const {
//     name,
//     address,
//     address: { city },
// } = person;

// console.log(name);
// console.log(city);
// console.log(address);
const company = {
    name: "Acme",
    ceo: { name: "Meera", joined: 2015 },
    offices: ["Pune", "Bengaluru", "Delhi"],
};
const {
    name: companyName,
    ceo: { name: ceoName },
    offices: [headOffice],
} = company;

// const { name: companyName } = company;
// const { name: ceoName } = company.ceo;
// const { [0]: headOffice } = company.offices;

console.log(companyName);
console.log(ceoName);
console.log(headOffice);

const formatAddress = function ({ street, city, pin }) {
    return street + ", " + city + " - " + pin;
};

const address = { street: "abc", city: "def", pin: 12 };
console.log(formatAddress(address));

const createUser = function () {};
