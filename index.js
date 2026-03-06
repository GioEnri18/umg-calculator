const math = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  power: (a, b) => Math.pow(a, b),
  sqrt: (a) => Math.sqrt(a)
};

console.log("Calculadora Científica (v0.1)");
console.log("Suma (5 + 3):", math.add(5, 3));
console.log("Resta (10 - 4):", math.subtract(10, 4));
console.log("Potencia (2^3):", math.power(2, 3));\nconsole.log("Raíz (16):", math.sqrt(16));
