const assert = require("node:assert");
const { greet } = require("./index.js");

assert.ok(greet().includes("app"), "greet mentions the fixture");
console.log("ok");
