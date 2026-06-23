function clasificarNota(nota) {
    if (nota >= 4.0) {
        return "Aprobado";
    }
    return "Reprobado"
}

console.log("5.5 -> está ", clasificarNota(5.5));
console.log("3.9 -> está ", clasificarNota(3.9));
console.log("4.0 -> está ", clasificarNota(4.0));
