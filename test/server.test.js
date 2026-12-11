import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { crearServidor } from '../server.js';
import { once } from 'node:events';

describe('servidor', () => {
  let servidor;
  let puerto;

  before(async () => {
    servidor = crearServidor('public');
    servidor.listen(0);
    await once(servidor, 'listening');
    puerto = servidor.address().port;
  });

  after(async () => {
    await new Promise(resolve => servidor.close(resolve));
  });

  async function pedir(ruta, metodo = 'GET') {
    return new Promise((resolve, reject) => {
      const url = `http://localhost:${puerto}${ruta}`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);

      fetch(url, { method: metodo, signal: controller.signal })
        .then(res => {
          clearTimeout(timeout);
          res.text().then(body => {
            resolve({ statusCode: res.status, headers: Object.fromEntries(res.headers), body });
          });
        })
        .catch(err => {
          clearTimeout(timeout);
          reject(err);
        });
    });
  }

  test('GET / devuelve 200 y text/html', async () => {
    const res = await pedir('/');
    assert.equal(res.statusCode, 200);
    assert.ok(res.headers['content-type'].includes('text/html'));
    assert.ok(res.body.includes('Ronald Servicios'));
  });

  test('GET /css/estilos.css devuelve 200 y text/css', async () => {
    const res = await pedir('/css/estilos.css');
    assert.equal(res.statusCode, 200);
    assert.ok(res.headers['content-type'].includes('text/css'));
  });

  test('GET /js/app.js devuelve 200 y application/javascript', async () => {
    const res = await pedir('/js/app.js');
    assert.equal(res.statusCode, 200);
    assert.ok(res.headers['content-type'].includes('application/javascript'));
  });

  test('archivo inexistente devuelve 404', async () => {
    const res = await pedir('/no-existe.html');
    assert.equal(res.statusCode, 404);
  });

  test('ruta con .. devuelve 403 o 404', async () => {
    const res = await pedir('/../package.json');
    assert.ok(res.statusCode === 403 || res.statusCode === 404);
  });

  test('POST devuelve 405', async () => {
    const res = await pedir('/', 'POST');
    assert.equal(res.statusCode, 405);
    assert.ok(res.headers.allow.includes('GET'));
  });

  test('HEAD devuelve solo cabeceras', async () => {
    const res = await pedir('/', 'HEAD');
    assert.equal(res.statusCode, 200);
    assert.equal(res.body, '');
  });
});