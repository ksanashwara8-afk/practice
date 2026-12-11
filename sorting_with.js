const isStringOutOfOrder = (left, right) => left.length > right.length;
const isNumberOutOfOrder = (left, right) => left > right;

const onePass = ([...numbers], order) => {
    for (let i = 0; i < numbers.length - 1; i++) {
        if (order(numbers[i], numbers[i + 1])) {
            const first = numbers[i];
            numbers[i] = numbers[i + 1];
            numbers[i + 1] = first;
        }
    }
    return numbers;
};

const bubbleSort = ([...numbers], order, limit = numbers.length - 1) => {
    if (numbers[0] === undefined) return [];
    const result = onePass(numbers, order);
    return limit > 0 ? bubbleSort(result, order, limit - 1) : result;
};

const main = () => {
    const numbers = [2, 8, 3, 6];
    console.log("Orignal : ", numbers);
    console.log("Sorted : ", bubbleSort(numbers, isNumberOutOfOrder));
    console.log(
        "Strings sorted by first alphabet: ",
        bubbleSort(["pear", "apple", "Zebra", "banana"], isNumberOutOfOrder),
    );
    console.log(
        "Strings sorted by length: ",
        bubbleSort(
            ["pear", "apple", "Zebra", "kiwi", "banana", "pie"],
            isStringOutOfOrder,
        ),
    );
};

main();
