const agregarProducto = require('../carrito');

test('agrega un producto al carrito', () => {

    expect(
        agregarProducto(['pan'], 'leche')
    ).toEqual(['pan', 'leche']);
});

