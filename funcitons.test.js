const cap = require("./functions");

test("capital", () => {
  expect(cap("wOrd")).toBe("O");
});
