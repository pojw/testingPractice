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

function calulator(num1, num2, oper) {
  return eval(`${num1}${oper}${num2}`);
}

module.exports = {
  cap: capital,
  reverseString: reverseString,
  calulator: calulator,
};
