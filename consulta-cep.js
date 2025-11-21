const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("digite um cep: ", async (cep) => {
  try {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.erro) {
      console.log("CEP não encontrado!");
    } else {
      console.log("\nResultado:");
      console.log("Logradouro:", data.logradouro);
      console.log("Bairro:", data.bairro);
    }
  } catch (error) {
    console.error("Erro ao consultar API:", error);
  }
  rl.close();
});
