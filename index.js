function calcularPreco(precoUnitario, quantidade) {
    let total = precoUnitario * quantidade;
    return total;
}

let resultado = calcularPreco(12, 3);

console.log("O preço total é: R$" + resultado); 