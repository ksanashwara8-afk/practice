const assert = require("node:assert");

const { describe, it } = require("node:test");
const { isPrime, fibonacci } = require("../numbers");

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
    it("should return false for even numbers greater than 2", () => {
        const evenNumbers = [4, 6, 8, 10];

        for (const number of evenNumbers) {
            assert.strictEqual(
                isPrime(number),
                false,
                `isPrime(${number}) should be false`,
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
});
