const isPrime = (number) => {
    if (number < 2) {
        return false;
    }

    for (let divisor = 2; divisor < number; divisor = divisor + 1) {
        if (number % divisor === 0) {
            return false;
        }
    }

    return true;
};

const fibonacci = (count) => {
    const terms = [0, 1];

    while (terms.length < count) {
        const last = terms[terms.length - 1];
        const secondLast = terms[terms.length - 2];
        terms.push(last + secondLast);
    }

    return terms.slice(0, count);
};

const factorial = (number) => {
    let result = 1;

    for (let factor = 2; factor <= number; factor = factor + 1) {
        result = result * factor;
    }

    return result;
};

module.exports = { isPrime, fibonacci, factorial };
