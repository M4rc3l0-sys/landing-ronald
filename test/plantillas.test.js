import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { escaparHtml, enlaceWhatsApp, mensajeProducto } from '../public/js/formato.js';
import {
  portada,
  tarjetasCategorias,
  tarjetasProductos,
  bloquesServicios,
  bloquesVentajas,
  seccionContacto,
  pie
} from '../public/js/plantillas.js';

const datosMock = {
  empresa: { nombre: 'Ronald Servicios', lema: 'Test', descripcion: 'Desc' },
  contacto: {
    whatsapp: '34600000000',
    telefono: '+34 600 000 000',
    email: 'hola@test.com',
    direccion: 'Calle 123',
    horario: ['Lun–Vie 9:00–19:00'],
    redes: [{ nombre: 'Instagram', url: 'https://instagram.com/test' }]
  },
  categorias: [
    { id: 'moviles', nombre: 'Móviles', icono: 'movil' },
    { id: 'ordenadores', nombre: 'Ordenadores', icono: 'portatil' },
    { id: 'vacia', nombre: 'Vacía', icono: 'herramienta' }
  ],
  productos: [
    { id: 'p1', categoria: 'moviles', nombre: 'iPhone 15', frase: 'Genial', precio: 959, icono: 'movil', destacado: true },
    { id: 'p2', categoria: 'moviles', nombre: 'Samsung S24', frase: 'Bueno', precio: 899, icono: 'movil', destacado: false },
    { id: 'p3', categoria: 'ordenadores', nombre: 'MacBook Air', frase: 'Ligero', precio: 1199, icono: 'portatil', destacado: false }
  ],
  servicios: [
    { titulo: 'Reparación', texto: 'Arreglamos todo', icono: 'herramienta' },
    { titulo: 'Soporte', texto: 'Te ayudamos', icono: 'portatil' }
  ],
  ventajas: [
    { titulo: 'Garantía', texto: '3 años', icono: 'escudo' },
    { titulo: 'Envío', texto: 'Gratis', icono: 'camion' }
  ]
};

describe('portada', () => {
  test('incluye nombre del producto', () => {
    const html = portada(datosMock.productos[0], datosMock.empresa, datosMock.contacto);
    assert.ok(html.includes('iPhone 15'));
  });

  test('incluye enlace #productos', () => {
    const html = portada(datosMock.productos[0], datosMock.empresa, datosMock.contacto);
    assert.ok(html.includes('href="#productos"'));
  });

  test('incluye botón Contactar con WhatsApp', () => {
    const html = portada(datosMock.productos[0], datosMock.empresa, datosMock.contacto);
    assert.ok(html.includes('wa.me'));
  });

  test('escapa HTML en nombre', () => {
    const producto = { ...datosMock.productos[0], nombre: '<script>alert(1)</script>' };
    const html = portada(producto, datosMock.empresa, datosMock.contacto);
    assert.ok(html.includes('&lt;script&gt;'));
    assert.ok(!html.includes('<script>'));
  });
});

describe('tarjetasCategorias', () => {
  test('crea id cat-<id> por categoría', () => {
    const html = tarjetasCategorias(datosMock.categorias);
    assert.ok(html.includes('href="#cat-moviles"'));
    assert.ok(html.includes('href="#cat-ordenadores"'));
    assert.ok(html.includes('href="#cat-vacia"'));
  });

  test('incluye nombre de categoría', () => {
    const html = tarjetasCategorias(datosMock.categorias);
    assert.ok(html.includes('Móviles'));
    assert.ok(html.includes('Ordenadores'));
  });
});

describe('tarjetasProductos', () => {
  test('crea section con id cat-<id> por categoría', () => {
    const html = tarjetasProductos(datosMock.productos, datosMock.categorias, datosMock.contacto);
    assert.ok(html.includes('id="cat-moviles"'));
    assert.ok(html.includes('id="cat-ordenadores"'));
    assert.ok(html.includes('id="cat-vacia"'));
  });

  test('cada producto tiene enlace wa.me con mensajeProducto', () => {
    const html = tarjetasProductos(datosMock.productos, datosMock.categorias, datosMock.contacto);
    assert.ok(html.includes('wa.me/34600000000?text='));
    assert.ok(html.includes('iPhone%2015'));
    assert.ok(html.includes('Samsung%20S24'));
    assert.ok(html.includes('MacBook%20Air'));
  });

  test('categoría sin productos muestra mensaje amable', () => {
    const html = tarjetasProductos(datosMock.productos, datosMock.categorias, datosMock.contacto);
    assert.ok(html.includes('Pronto tendremos novedades aquí'));
  });

  test('nombre con <b> aparece escapado', () => {
    const productos = [{ ...datosMock.productos[0], nombre: 'Test <b>bold</b>' }];
    const html = tarjetasProductos(productos, datosMock.categorias, datosMock.contacto);
    assert.ok(html.includes('Test &lt;b&gt;bold&lt;/b&gt;'));
    assert.ok(!html.includes('<b>'));
  });

  test('producto sin precio muestra "Consultar precio"', () => {
    const productos = [{ ...datosMock.productos[0], precio: undefined }];
    const html = tarjetasProductos(productos, datosMock.categorias, datosMock.contacto);
    assert.ok(html.includes('Consultar precio'));
  });
});

describe('bloquesServicios', () => {
  test('genera bloques con icono, título y texto', () => {
    const html = bloquesServicios(datosMock.servicios);
    assert.ok(html.includes('Reparación'));
    assert.ok(html.includes('Arreglamos todo'));
    assert.ok(html.includes('Soporte'));
    assert.ok(html.includes('Te ayudamos'));
  });
});

describe('bloquesVentajas', () => {
  test('genera bloques con icono, título y texto', () => {
    const html = bloquesVentajas(datosMock.ventajas);
    assert.ok(html.includes('Garantía'));
    assert.ok(html.includes('3 años'));
    assert.ok(html.includes('Envío'));
    assert.ok(html.includes('Gratis'));
  });
});

describe('seccionContacto', () => {
  test('incluye botón WhatsApp', () => {
    const html = seccionContacto(datosMock.contacto);
    assert.ok(html.includes('wa.me/34600000000'));
    assert.ok(html.includes('Contactar por WhatsApp'));
  });

  test('incluye enlace tel:', () => {
    const html = seccionContacto(datosMock.contacto);
    assert.ok(html.includes('href="tel:+34600000000"'));
  });

  test('incluye mailto:', () => {
    const html = seccionContacto(datosMock.contacto);
    assert.ok(html.includes('href="mailto:hola@test.com"'));
  });

  test('sin email no genera mailto:', () => {
    const contacto = { ...datosMock.contacto, email: '' };
    const html = seccionContacto(contacto);
    assert.ok(!html.includes('mailto:'));
  });

  test('incluye dirección y horario', () => {
    const html = seccionContacto(datosMock.contacto);
    assert.ok(html.includes('Calle 123'));
    assert.ok(html.includes('Lun–Vie 9:00–19:00'));
  });
});

describe('pie', () => {
  test('incluye nombre de empresa y año', () => {
    const anio = new Date().getFullYear();
    const html = pie(datosMock.empresa, datosMock.contacto, anio);
    assert.ok(html.includes('Ronald Servicios'));
    assert.ok(html.includes(anio.toString()));
  });

  test('redes tienen rel="noopener"', () => {
    const html = pie(datosMock.empresa, datosMock.contacto, 2024);
    assert.ok(html.includes('rel="noopener"'));
  });
});