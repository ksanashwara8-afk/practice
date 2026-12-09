const assert = require("node:assert");

const { describe, it } = require("node:test");
const { isPrime, fibonacci, factorial } = require("../numbers");

describe("isPrime", () => {
    it("should return false for 1", () => {
        assert.strictEqual(isPrime(1), false);
    });
    it("should return true for 7", () => {
        assert.strictEqual(isPrime(7), true);
    });
    it("should return true for 5", () => {
        assert.strictEqual(isPrime("5"), true);
    });
    it("should return false for 9", () => {
        assert.strictEqual(isPrime("9"), false);
    });

    it("should return true", () => {
        const evenNumbers = [2, 3, 5, 7, 11, 13];

        for (const number of evenNumbers) {
            assert.strictEqual(
                isPrime(number),
                true,
                `isPrime(${number})be true`,
            );
        }
    });
});

describe("fibonacci", () => {
    it("should return []", () => {
        assert.deepStrictEqual(fibonacci(0), []);
    });
    it("should return [0]", () => {
        assert.deepStrictEqual(fibonacci(1), [0]);
    });
    it("should return [0,1,1]", () => {
        assert.deepStrictEqual(fibonacci(3), [0, 1, 1]);
    });
    it("should return 10 elements", () => {
        assert.deepStrictEqual(
            fibonacci(10),
            [0, 1, 1, 2, 3, 5, 8, 13, 21, 34],
        );
    });
});

describe("factorial", () => {
    it("should return 1", () => {
        assert.strictEqual(factorial(0), 1);
    });
    it("should return 2", () => {
        assert.strictEqual(factorial(2), 2);
    });
    it("should return 3", () => {
        assert.strictEqual(factorial(3), 6);
    });
});
