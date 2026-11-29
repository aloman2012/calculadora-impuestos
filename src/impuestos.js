function calcularIVA(precio, tipo = 21) {
    return Number((precio * tipo / 100).toFixed(2));
}

function precioFinal(precio, tipo = 21) {
    return precio + calcularIVA(precio, tipo);
}

function aplicarDescuento(precio, descuento) {
    return precio - precio * descuento / 100;
}

console.log(precioFinal(200));
console.log(precioFinal(100, 10));
