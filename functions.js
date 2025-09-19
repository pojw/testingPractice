function sum(a, b) {
  return a + b;
}
//module.exports = sum;

function capital(string) {
  string = string.split("");
  for (let i = 0; i < string.length; i++) {
    if (string[i].toUpperCase() == string[i]) {
      return string[i];
    }
  }
}

function reverseString(string) {
  string = string.split("");
  string.reverse();
  string = string.join("");
  return string;
}
module.exports = {
  cap: capital,
  reverseString: reverseString,
};
