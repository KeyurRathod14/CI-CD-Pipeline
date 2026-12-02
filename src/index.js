const { add, subtract, multiply, divide } = require("./calculator");

const [operation, left, right] = process.argv.slice(2);
const a = Number(left);
const b = Number(right);

const operations = {
  add,
  subtract,
  multiply,
  divide,
};

if (!operations[operation] || Number.isNaN(a) || Number.isNaN(b)) {
  console.log("Usage: node src/index.js <add|subtract|multiply|divide> <a> <b>");
  process.exit(1);
}

console.log(operations[operation](a, b));
