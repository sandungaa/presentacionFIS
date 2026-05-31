function aplicarDescuento(total, porcentaje)
{
    return total - (total * porcentaje / 100);
}

module.exports = aplicarDescuento;