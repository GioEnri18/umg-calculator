const math = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  power: (a, b) => Math.pow(a, b),
  sqrt: (a) => Math.sqrt(a),
  divide: (a, b) => (b === 0 ? "Error: Div por cero" : a / b),
  percentage: (a, b) => (a * b) / 100,
  log: (a) => Math.log10(a)
};

console.log("--- Calculadora Científica UMG (v1.1) ---");
console.log("Suma (5 + 3):", math.add(5, 3));
console.log("Resta (10 - 4):", math.subtract(10, 4));
console.log("Potencia (2^3):", math.power(2, 3));
console.log("Raíz (16):", math.sqrt(16));
console.log("División (10 / 2):", math.divide(10, 2));
console.log("Porcentaje (20% de 500):", math.percentage(20, 500));
console.log("Logaritmo (100):", math.log(100));
console.log("-----------------------------------------");
