function subtotal(precio, cantidad = 1) {
    return precio * cantidad;
}

function aplicarIva(monto){
    return monto * 1.19;
}

function aplicarDescuento(monto, porcentaje = 0){
    return monto - (monto * (porcentaje / 100));
}

function generarBoleta(producto, precio, cantidad = 1, descuento = 0){
    let sub = subtotal(precio, cantidad);
    let conIva = aplicarIva(sub);
    let final = aplicarDescuento(conIva, descuento);

    final = Math.round(final);

    return `${producto} x ${cantidad} = $${final.toLocaleString("es-CL")}`;
}

// Compra 1 (sin descuento)
console.log(
    generarBoleta("Café", 2500, 2)
);

// Compra 2 (con 10% descuento)
console.log(
    generarBoleta("Té", 1800, 1, 10)
);