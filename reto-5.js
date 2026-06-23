function secreto() {
    let clave = "555ZZZ";
    return clave;
}

console.log(secreto());

// ReferenceError porque clave solo existe dentro de secreto()
//console.log(clave);
