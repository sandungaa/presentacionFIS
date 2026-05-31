let productos = [];

function agregar(nombre){
    productos.push(nombre);
}

function obtener(){
    return productos;
}

function limpiar(){
    productos = [];
}

module.exports = {
    agregar,
    obtener,
    limpiar
}