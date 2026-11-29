function calcularIVA(precio, tipo = 21) {
    return precio * tipo / 100;
}

function precioFinal(precio, tipo = 21) {
    return precio + calcularIVA(precio, tipo);
}

function aplicarDescuento(precio, descuento) {
    return precio - precio * descuento / 100;
}

console.log(precioFinal(100));
console.log(precioFinal(100, 10));
