function sum(a, b) {
  return a + b;
}
//module.exports = sum;

function cap(string) {
  string = string.split("");
  for (let i = 0; i < string.length; i++) {
    if (string[i].toUpperCase() == string[i]) {
      return string[i];
    }
  }
}
module.exports = cap;
console.log(sum("woRd"));
