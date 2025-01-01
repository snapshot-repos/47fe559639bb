const pc = require("picocolors");

function greet() {
  return "hello from the app fixture";
}

console.log(pc.green(greet()));

module.exports = { greet };
