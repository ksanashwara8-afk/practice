const numbers = [5, 2, 4, 1, 3, 8, 1];

const onePass = ([...numbers], i = 0) => {
    if (numbers[i] > numbers[i + 1]) {
        const first = numbers[i];
        numbers[i] = numbers[i + 1];
        numbers[i + 1] = first;
    }
    return i > numbers.length ? numbers : onePass(numbers, i + 1);
};

const bubbleSortNumbers = ([...numbers], limit = numbers.length - 1) => {
    if (numbers[0] === undefined) return [];
    const result = onePass(numbers);
    return limit > 0 ? bubbleSortNumbers(result, limit - 1) : result;
};

const oneStringPass = ([...strings], i = 0) => {
    if (strings[i].length > strings[i + 1].length) {
        const first = strings[i];
        strings[i] = strings[i + 1];
        strings[i + 1] = first;
    }
    return i > strings.length - 3 ? strings : oneStringPass(strings, i + 1);
};

const bubbleSortStrings = ([...strings], limit = strings.length - 1) => {
    if (strings[0] === undefined) return [];
    const result = oneStringPass(strings);
    return limit > 0 ? bubbleSortStrings(result, limit - 1) : result;
};

console.log("Orignal : ", numbers);
console.log("Sorted : ", bubbleSortNumbers(numbers));

console.log("Empty array : ", bubbleSortNumbers([]));
console.log(
    "Strings sorted by first alphabet: ",
    bubbleSortNumbers(["pear", "apple", "Zebra", "banana"]),
);
console.log(
    "Strings sorted by length: ",
    bubbleSortStrings(["pear", "apple", "Zebra", "kiwi", "banana", "pie"]),
);
