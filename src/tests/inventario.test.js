const inventario = require('../inventario');

beforeAll(() => {
    console.log('beforeAll ejecutado');
});

beforeEach(() => {
    inventario.limpiar();
    console.log('beforeEach ejecutado');
});

test('agrega un producto', () => {

    inventario.agregar('pan');

    expect(
        inventario.obtener()
    ).toContain('pan');

});

test('carrito inicia vacio en cada test', () => {

    expect(
        inventario.obtener()
    ).toEqual([]);

});

test('agrega multiples productos', () => {

    inventario.agregar('leche');
    inventario.agregar('queso');

    expect(
        inventario.obtener().length
    ).toBe(2);

});