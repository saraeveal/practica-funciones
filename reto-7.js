function crearTarjeta(nombre, cargo) {
    function formatear(){
        return nombre + "-" + cargo;
    }
    return formatear();
}
console.log(crearTarjeta("Ada Lovelace","Programadora"));

// ReferenceError: formatear solo existe dentro de crearTarjeta()
//console.log(formatear());

