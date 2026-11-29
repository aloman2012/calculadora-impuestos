function calcularIVA(precio) {
    return precio * 0.21;
}

function precioFinal(precio) {
    return precio + calcularIVA(precio);
}

function aplicarDescuento(precio, descuento) {
    return precio - precio * descuento / 100;
}

console.log(precioFinal(100));
