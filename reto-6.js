function esMayorDeEdad(edad) {
    return edad >= 18;
}

function mensajeAcceso(edad) {

    if (esMayorDeEdad(edad)) {
        return "Acceso permitido";
    }
    return "Acceso denegado";
}

console.log("20 ->", mensajeAcceso(20));
console.log("15 ->", mensajeAcceso(15));