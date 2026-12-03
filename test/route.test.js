const test = require("node:test");
const assert = require("node:assert/strict");
const { greatCircle } = require("../index.js");

test("route keeps the ends and the name", () => {
  const route = greatCircle([0, 0], [10, 20], { npoints: 4, properties: { name: "wire" } });
  assert.equal(route.properties.name, "wire");
  assert.equal(route.geometry.coordinates.length, 4);
  assert.equal(route.geometry.coordinates[0][0], 0);
  assert.equal(route.geometry.coordinates[0][1], 0);
  assert.equal(route.geometry.coordinates[3][0], 10);
  assert.equal(route.geometry.coordinates[3][1], 20);
});

test("same pin repeats", () => {
  const route = greatCircle([1, 2], [1, 2], { npoints: 3, properties: { name: "wire" } });
  assert.equal(route.geometry.coordinates.length, 3);
  assert.equal(route.geometry.coordinates[1][0], 1);
  assert.equal(route.geometry.coordinates[1][1], 2);
  assert.equal(route.properties.name, "wire");
});
