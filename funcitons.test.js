const myFuntions = require("./functions");
test("capital", () => {
  expect(myFuntions.cap("wOrd")).toBe("O");
});

test("reverse string", () => {
  expect(myFuntions.reverseString("jay")).toBe("yaj");
});
