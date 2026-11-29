/**
 * Calcula el importe del IVA.
 * @param {number} precio - Precio sin IVA.
 * @param {number} [tipo=21] - Porcentaje de IVA.
 * @returns {number} Importe del IVA.
 */
function calcularIVA(precio, tipo = 21) {
    return Number((precio * tipo / 100).toFixed(2));
}
/**
 * Calcula el precio final con IVA.
 * @param {number} precio - Precio base.
 * @param {number} [tipo=21] - Porcentaje de IVA.
 * @returns {number} Precio final.
 */
function precioFinal(precio, tipo = 21) {
    return precio + calcularIVA(precio, tipo);
}

/**
 * Aplica un descuento al precio.
 * @param {number} precio - Precio original.
 * @param {number} descuento - Porcentaje de descuento.
 * @returns {number} Precio con descuento.
 */
function aplicarDescuento(precio, descuento) {
    return precio - precio * descuento / 100;
}

console.log(precioFinal(300));
console.log(precioFinal(100, 10));
