const isStringOutOfOrder = (left, right) => left.length > right.length;
const isNumberOutOfOrder = (left, right) => left > right;

const onePass = ([...numbers], order, i = 0) => {
    if (order(numbers[i], numbers[i + 1])) {
        const first = numbers[i];
        numbers[i] = numbers[i + 1];
        numbers[i + 1] = first;
    }
    return i > numbers.length ? numbers : onePass(numbers, order, i + 1);
};

const bubbleSortNumbers = ([...numbers], order, limit = numbers.length - 1) => {
    if (numbers[0] === undefined) return [];
    const result = onePass(numbers, order);
    return limit > 0 ? bubbleSortNumbers(result, order, limit - 1) : result;
};

const oneStringPass = ([...strings], order, i = 0) => {
    if (order(strings[i].length, strings[i + 1].length)) {
        const first = strings[i];
        strings[i] = strings[i + 1];
        strings[i + 1] = first;
    }
    return i > strings.length - 3
        ? strings
        : oneStringPass(strings, order, i + 1);
};

const bubbleSortStrings = ([...strings], order, limit = strings.length - 1) => {
    if (strings[0] === undefined) return [];
    const result = oneStringPass(strings, order);
    return limit > 0 ? bubbleSortStrings(result, order, limit - 1) : result;
};

const main = () => {
    const numbers = [5, 2, 4, 1, 3, 8, 1];

    console.log("Orignal : ", numbers);
    console.log("Sorted : ", bubbleSortNumbers(numbers, isNumberOutOfOrder));

    console.log("Empty array : ", bubbleSortNumbers([], isNumberOutOfOrder));
    console.log(
        "Strings sorted by first alphabet: ",
        bubbleSortNumbers(
            ["pear", "apple", "Zebra", "banana"],
            isNumberOutOfOrder,
        ),
    );
    console.log(
        "Strings sorted by length: ",
        bubbleSortStrings(
            ["pear", "apple", "Zebra", "kiwi", "banana", "pie"],
            isNumberOutOfOrder,
        ),
    );
};

main();
