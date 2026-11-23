const headAndTail = function ([first, ...array]) {
    return { head: first, tail: array };
};
console.log(headAndTail([1, 2, 4, 5]));

const withoutPassword = function ({ name, city }) {
    return { name: name, city: city };
};
console.log(
    withoutPassword({ name: "Asha", password: "secret", city: "Pune" }),
);
