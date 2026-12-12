const counted = () => {
    const compare = (left, right) => {
        compare.calls++;
        return left - right;
    };

    compare.calls = 0;
    return compare;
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
    }
    return [numbers, swapped];
};

const bubbleSort = ([...numbers], order, limit = numbers.length - 1) => {
    if (numbers.length <= 1) return numbers;

    const [result, swapped] = onePass(numbers, order);

    if (!swapped || limit <= 2) return result;

    return bubbleSort(result, order, limit - 1);
};

const scrambled = [];
const ascending = [];

for (let index = 0; index < 100; index++) {
    scrambled.push((index * 7919) % 1009);
    ascending.push(index);
}

const datasets = [
    ["scrambled", scrambled],
    ["already sorted", ascending],
];

for (const [label, data] of datasets) {
    const forBubble = counted();
    bubbleSort(data, forBubble);

    const forBuiltIn = counted();
    data.toSorted(forBuiltIn);

    console.log(
        label,
        "bubble:",
        forBubble.calls,
        "built-in:",
        forBuiltIn.calls,
    );
}
