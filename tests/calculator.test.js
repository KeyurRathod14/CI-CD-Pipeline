const test = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, multiply, divide } = require("../src/calculator");

test("adds two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("subtracts two numbers", () => {
  assert.equal(subtract(10, 4), 6);
});

test("multiplies two numbers", () => {
  assert.equal(multiply(3, 5), 15);
});

test("divides two numbers", () => {
  assert.equal(divide(8, 2), 4);
});

test("rejects division by zero", () => {
  assert.throws(() => divide(8, 0), /Cannot divide by zero/);
});
