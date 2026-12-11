const isNumberOutOfOrder = (left, right) => left > right;
const isStringOutOfOrder = (left, right) => left.length > right.length;

const onePass = ([...numbers], order) => {
    let swapped = false;
    for (let i = 0; i < numbers.length - 1; i++) {
        const state = order(numbers[i], numbers[i + 1]);

        if (state) {
            const first = numbers[i];
            numbers[i] = numbers[i + 1];
            numbers[i + 1] = first;
            swapped = true;
        }
    }
    return [numbers, swapped];
};

const bubbleSort = ([...numbers], order, limit = numbers.length - 1) => {
    if (numbers.length <= 1) return numbers;

    const [result, swapped] = onePass(numbers, order);
    if (!swapped && limit <= 1) return result;

    return bubbleSort(result, order, limit - 1);
};

const main = () => {
    const numbers = [4, 3, 1, 5, 2];
    console.log("Sorted : ", bubbleSort(a, isNumberOutOfOrder));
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
