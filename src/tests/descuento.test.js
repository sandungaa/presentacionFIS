const aplicarDescuento = require('../descuento')

test('aplica 10% de descuento', () => {
    expect(
        aplicarDescuento(100,10)
    ).toBe(90);
})

test('sin descuento devuelve lo mismo', () => {
    expect(
        aplicarDescuento(100,0)
    ).toBe(100);
})
