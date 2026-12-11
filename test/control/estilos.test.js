import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../../public/css/estilos.css', import.meta.url), 'utf8');

test('ningún texto de la página mide menos de 16 px', () => {
  const pequenos = [];
  for (const m of css.matchAll(/font-size:\s*([\d.]+)(rem|px)/g)) {
    const px = m[2] === 'rem' ? Number(m[1]) * 16 : Number(m[1]);
    if (px < 16) pequenos.push(m[0]);
  }
  assert.deepEqual(pequenos, [], 'tamaños menores de 16 px: ' + pequenos.join(', '));
});

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a, b) {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

test('el botón de WhatsApp (modo claro) tiene contraste de texto ≥ 4,5:1', () => {
  const regla = css.match(/\.contacto-boton-whatsapp\s*\{([^}]*)\}/)[1];
  const fondo = regla.match(/background:\s*(#[0-9a-fA-F]{6})/)?.[1];
  const colorTexto = regla.match(/[^-]color:\s*([^;]+);/)[1].trim();
  const texto = colorTexto.startsWith('var(')
    ? css.match(new RegExp(colorTexto.slice(4, -1).replace(/-/g, '\\-') + ':\\s*(#[0-9a-fA-F]{6})'))[1]
    : colorTexto;
  assert.ok(fondo, 'no se encontró el fondo del botón');
  const c = contraste(fondo, texto);
  assert.ok(c >= 4.5, `contraste ${c.toFixed(2)}:1 entre ${texto} y ${fondo}`);
});
