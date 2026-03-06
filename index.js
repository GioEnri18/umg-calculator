const math = {
  add: (a, b) => a + b,
  divide: (a, b) => (b === 0 ? "Error: Div por cero" : a / b)
};

console.log("Calculadora Científica (v0.1)");
console.log("Suma (5 + 3):", math.add(5, 3));
console.log("División (10 \/ 2):", math.divide(10, 2));\nconsole.log("División segura (10 \/ 0):", math.divide(10, 0));
