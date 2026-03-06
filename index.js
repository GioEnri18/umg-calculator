const math = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  power: (a, b) => Math.pow(a, b),
  sqrt: (a) => Math.sqrt(a),
  divide: (a, b) => (b === 0 ? "Error: Div por cero" : a / b)
};

console.log("Calculadora Científica (v1.0)");
console.log("Suma (5 + 3):", math.add(5, 3));
console.log("Resta (10 - 4):", math.subtract(10, 4));
console.log("Potencia (2^3):", math.power(2, 3));
console.log("Raíz (16):", math.sqrt(16));
console.log("División (10 / 2):", math.divide(10, 2));
console.log("División segura (10 / 0):", math.divide(10, 0));
// Preparando lanzamiento v1.0
