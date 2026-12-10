const numbers = [5, 2, 4, 1, 3, 8, 1];

const onePass = ([...numbers], i = 0) => {
    if (numbers[i] > numbers[i + 1]) {
        const first = numbers[i];
        numbers[i] = numbers[i + 1];
        numbers[i + 1] = first;
    }
    return i === numbers.length - 1 ? numbers : onePass(numbers, i + 1);
};

const bubbleSortNumbers = ([...numbers], limit = numbers.length - 1) => {
    if (numbers[0] === undefined) return [];
    const result = onePass(numbers);
    return limit > 0 ? bubbleSortNumbers(result, limit - 1) : result;
};

console.log("Orignal : ", numbers);
console.log("Sorted : ", bubbleSortNumbers(numbers));

console.log(bubbleSortNumbers([]));
