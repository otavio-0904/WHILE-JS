const listaDeDestinos = ["Salvador", "São Paulo", "Rio de Janeiro", "Curitiba"];
const destinoDesejado = prompt("Digite o destino que você deseja:"); // Solicita ao usuário que digite o destino

let contador = 0;
let destinoEncontrado = false;

while (contador < listaDeDestinos.length) { // condição do while
    if (destinoDesejado === listaDeDestinos[contador]) { // verifica se o destino corresponde
        console.log("Destino encontrado!");
        destinoEncontrado = true; // altera o status da variável
        break; // interrompe o loop
    } else {
        console.log("Verificando próximo destino...");
    }
    contador++; // incrementa o contador
}

if (destinoEncontrado === false) { // verifica se o destino não foi encontrado
    console.log("Destino não encontrado. Por favor, verifique se digitou corretamente.");
}
