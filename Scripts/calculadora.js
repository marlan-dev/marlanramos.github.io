function calcular(a, b, operacao) {
  switch (operacao) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : "Erro: divisão por zero";
    default:
      return "Operação inválida";
  }
}

// Teste
console.log(calcular(10, 2, "+"));