import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatearPrecio,
  enlaceWhatsApp,
  enlaceTelefono,
  escaparHtml,
  mensajeProducto,
  generarId
} from '../public/js/formato.js';

describe('formatearPrecio', () => {
  test('entero positivo devuelve "Desde X €"', () => {
    assert.match(formatearPrecio(899), /^Desde 899\s€$/);
  });

  test('número con decimales devuelve con decimales', () => {
    assert.match(formatearPrecio(19.5), /^Desde 19,5\s€$/);
  });

  test('undefined devuelve "Consultar precio"', () => {
    assert.equal(formatearPrecio(undefined), 'Consultar precio');
  });

  test('NaN devuelve "Consultar precio"', () => {
    assert.equal(formatearPrecio(NaN), 'Consultar precio');
  });

  test('negativo devuelve "Consultar precio"', () => {
    assert.equal(formatearPrecio(-10), 'Consultar precio');
  });

  test('cero devuelve "Desde 0 €"', () => {
    assert.match(formatearPrecio(0), /^Desde 0\s€$/);
  });
});

describe('enlaceWhatsApp', () => {
  test('número con espacios y guiones y mensaje codificado', () => {
    const resultado = enlaceWhatsApp('+34 600-000-000', 'Hola ¿qué tal?');
    assert.ok(resultado.startsWith('https://wa.me/34600000000?text='));
    assert.ok(resultado.includes('Hola%20%C2%BFqu%C3%A9%20tal%3F'));
  });

  test('número vacío devuelve null', () => {
    assert.equal(enlaceWhatsApp('', 'mensaje'), null);
  });

  test('número sin dígitos devuelve null', () => {
    assert.equal(enlaceWhatsApp('abc', 'mensaje'), null);
  });

  test('sin mensaje devuelve URL sin text', () => {
    const resultado = enlaceWhatsApp('34600000000', '');
    assert.equal(resultado, 'https://wa.me/34600000000');
  });

  test('null devuelve null', () => {
    assert.equal(enlaceWhatsApp(null, 'mensaje'), null);
  });
});

describe('enlaceTelefono', () => {
  test('quita espacios y guiones', () => {
    assert.equal(enlaceTelefono('+34 600-000-000'), 'tel:+34600000000');
  });

  test('vacío devuelve null', () => {
    assert.equal(enlaceTelefono(''), null);
  });
});

describe('escaparHtml', () => {
  test('escapa & < > " \'', () => {
    const entrada = '<script>"&\'';
    const esperado = '&lt;script&gt;&quot;&amp;&#39;';
    assert.equal(escaparHtml(entrada), esperado);
  });

  test('vacío devuelve vacío', () => {
    assert.equal(escaparHtml(''), '');
  });

  test('null devuelve vacío', () => {
    assert.equal(escaparHtml(null), '');
  });
});

describe('mensajeProducto', () => {
  test('incluye nombre del producto', () => {
    const msg = mensajeProducto({ nombre: 'iPhone 15' });
    assert.ok(msg.includes('iPhone 15'));
  });

  test('producto sin nombre usa texto genérico', () => {
    const msg = mensajeProducto({});
    assert.ok(msg.includes('este producto'));
  });
});

describe('generarId', () => {
  test('convierte a minúsculas y reemplaza espacios', () => {
    assert.equal(generarId('Móviles'), 'moviles');
  });

  test('elimina acentos', () => {
    assert.equal(generarId('Categoría'), 'categoria');
  });

  test('varios separadores se colapsan', () => {
    assert.equal(generarId('Audio y Video'), 'audio-y-video');
  });
});