import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contacto, productos, categorias } from '../../public/js/datos.js';
import { tarjetasProductos, seccionContacto } from '../../public/js/plantillas.js';

test('datos.js es el único sitio con el número de WhatsApp (la portada no lo lleva fijo)', () => {
  const numero = contacto.whatsapp.replace(/\D/g, '');
  for (const archivo of ['plantillas.js', 'app.js', 'formato.js']) {
    const codigo = readFileSync(new URL(`../../public/js/${archivo}`, import.meta.url), 'utf8');
    assert.ok(!codigo.includes(numero), `${archivo} tiene el número ${numero} escrito a mano`);
  }
});

test('cada producto tiene su "Lo quiero" a WhatsApp con su nombre en el mensaje', () => {
  const html = tarjetasProductos(productos, categorias, contacto);
  const enlaces = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(m => m[1]);
  assert.equal(enlaces.length, productos.length);
  for (const p of productos) {
    const enlace = enlaces.find(e => decodeURIComponent(e.split('?text=')[1] || '').includes(p.nombre));
    assert.ok(enlace, `sin enlace para ${p.nombre}`);
    assert.ok(enlace.startsWith(`https://wa.me/${contacto.whatsapp.replace(/\D/g, '')}?text=`));
  }
});

test('las secciones de cada categoría no quedan metidas dentro de la rejilla de productos', () => {
  const html = tarjetasProductos(productos, categorias, contacto);
  const primeraSeccion = html.indexOf('producto-categoria');
  const antes = html.slice(0, primeraSeccion);
  assert.ok(!antes.includes('productos-rejilla'),
    'las categorías están dentro de una .productos-rejilla: en escritorio se aplastan en columnas');
});

test('el correo de contacto se escapa también dentro del enlace mailto', () => {
  const html = seccionContacto({ email: 'a@b.es"><img src=x onerror=alert(1)>' });
  assert.ok(!html.includes('<img'), 'el correo inyecta HTML');
  assert.ok(html.includes('mailto:'));
});
