const byNumber = (left, right) => left - right;
const byLength = (left, right) => left.length - right.length;

const byText = (left, right) => {
    if (left < right) {
        return -1;
    }

    if (left > right) {
        return 1;
    }

    return 0;
};

const onePass = ([...numbers], order) => {
    let swapped = false;
    for (let i = 0; i < numbers.length - 1; i++) {
        if (order(numbers[i], numbers[i + 1]) > 0) {
            const first = numbers[i];
            numbers[i] = numbers[i + 1];
            numbers[i + 1] = first;
            swapped = true;
        }
        console.log(numbers);
    }
    return [numbers, swapped];
};

const bubbleSort = ([...numbers], order, limit = numbers.length - 1) => {
    if (numbers.length <= 1) return numbers;

    const [result, swapped] = onePass(numbers, order);

    if (!swapped || limit <= 2) return result;

    return bubbleSort(result, order, limit - 1);
};

const main = () => {
    const people = [
        { name: "Asha", age: 31 },
        { name: "Ravi", age: 24 },
        { name: "Meera", age: 28 },
    ];

    console.log(bubbleSort([5, 2, 4, 1, 3], byNumber));
    console.log(bubbleSort([5, 2, 4, 1, 3], (left, right) => right - left));
    console.log(bubbleSort(["pear", "apple", "fig", "banana"], byText));
    console.log(bubbleSort(["pear", "apple", "fig", "banana"], byLength));
    console.log(bubbleSort(people, (left, right) => left.age - right.age));

    const numbers = [10, 9, 1, 100, 25];
    console.log(numbers.sort((left, right) => left - right));
};

main();
