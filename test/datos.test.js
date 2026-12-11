import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  empresa,
  contacto,
  categorias,
  productos,
  servicios,
  ventajas
} from '../public/js/datos.js';

describe('datos - coherencia', () => {
  test('empresa tiene nombre, lema y descripción', () => {
    assert.ok(empresa.nombre && typeof empresa.nombre === 'string');
    assert.ok(empresa.lema && typeof empresa.lema === 'string');
    assert.ok(empresa.descripcion && typeof empresa.descripcion === 'string');
  });

  test('contacto tiene campos requeridos', () => {
    assert.ok(contacto.whatsapp && typeof contacto.whatsapp === 'string');
    assert.ok(contacto.telefono && typeof contacto.telefono === 'string');
    assert.ok(contacto.email && typeof contacto.email === 'string');
    assert.ok(contacto.direccion && typeof contacto.direccion === 'string');
    assert.ok(Array.isArray(contacto.horario) && contacto.horario.length > 0);
    assert.ok(Array.isArray(contacto.redes) && contacto.redes.length > 0);
  });

  test('categorías tienen id, nombre e icono únicos', () => {
    const ids = new Set();
    categorias.forEach(cat => {
      assert.ok(cat.id && typeof cat.id === 'string');
      assert.ok(cat.nombre && typeof cat.nombre === 'string');
      assert.ok(cat.icono && typeof cat.icono === 'string');
      assert.ok(!ids.has(cat.id), `ID de categoría duplicado: ${cat.id}`);
      ids.add(cat.id);
    });
  });

  test('productos tienen ids únicos', () => {
    const ids = new Set();
    productos.forEach(prod => {
      assert.ok(!ids.has(prod.id), `ID de producto duplicado: ${prod.id}`);
      ids.add(prod.id);
    });
  });

  test('cada producto tiene categoría válida', () => {
    const catIds = new Set(categorias.map(c => c.id));
    productos.forEach(prod => {
      assert.ok(catIds.has(prod.categoria), `Producto ${prod.id} tiene categoría inválida: ${prod.categoria}`);
    });
  });

  test('exactamente un producto destacado', () => {
    const destacados = productos.filter(p => p.destacado === true);
    assert.equal(destacados.length, 1, `Se esperaba 1 producto destacado, hay ${destacados.length}`);
  });

  test('precios son números positivos', () => {
    productos.forEach(prod => {
      assert.ok(typeof prod.precio === 'number' && Number.isFinite(prod.precio) && prod.precio >= 0,
        `Producto ${prod.id} tiene precio inválido: ${prod.precio}`);
    });
  });

  test('servicios tienen título, texto e icono', () => {
    servicios.forEach(s => {
      assert.ok(s.titulo && typeof s.titulo === 'string');
      assert.ok(s.texto && typeof s.texto === 'string');
      assert.ok(s.icono && typeof s.icono === 'string');
    });
  });

  test('ventajas tienen título, texto e icono', () => {
    ventajas.forEach(v => {
      assert.ok(v.titulo && typeof v.titulo === 'string');
      assert.ok(v.texto && typeof v.texto === 'string');
      assert.ok(v.icono && typeof v.icono === 'string');
    });
  });
});