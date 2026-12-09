const assert = require("node:assert");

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

const listPrimes = (limit) => {
    assert.strictEqual(typeof limit, "number", "listPrimes expects a number");

    const primes = [];

    for (let number = 2; number <= limit; number = number + 1) {
        if (isPrime(number)) {
            primes.push(number);
        }
    }

    return primes;
};

console.log(listPrimes(10));
console.log(listPrimes("10"));
