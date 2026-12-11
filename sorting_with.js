const isNumberOutOfOrder = (left, right) => left > right;
const isStringOutOfOrder = (left, right) => left.length > right.length;
const makeOdd = (n) => (n % 2 === 0 ? n - 1 : n);

const onePass = ([...numbers], order) => {
    for (let i = 0; i < numbers.length - 1; i++) {
        const state = order(numbers[i], numbers[i + 1]);

        if (state) {
            const first = numbers[i];
            numbers[i] = numbers[i + 1];
            numbers[i + 1] = first;
        }
        console.log(numbers);
    }
    return numbers;
};

const bubbleSort = ([...numbers], order, limit = numbers.length - 1) => {
    if (numbers[0] === undefined) return [];

    const result = onePass(numbers, order);
    // const state = order(numbers[limit - 1], numbers[limit]);
    // if (limit === (numbers.length - 1) / 2 && state === false) return result;

    return limit > 2 ? bubbleSort(result, order, limit - 1) : result;
};

const main = () => {
    const numbers = [4, 3, 1, 5, 2];
    console.log("Orignal : ", numbers);
    console.log("Sorted : ", bubbleSort(numbers, isNumberOutOfOrder));
    // console.log(
    //     "Strings sorted by first alphabet: ",
    //     bubbleSort(["pear", "apple", "Zebra", "banana"], isNumberOutOfOrder),
    // );
    // console.log(
    //     "Strings sorted by length: ",
    //     bubbleSort(
    //         ["pear", "apple", "Zebra", "kiwi", "banana", "pie"],
    //         isStringOutOfOrder,
    //     ),
    // );
};

main();
