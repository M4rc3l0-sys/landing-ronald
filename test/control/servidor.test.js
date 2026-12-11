import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

// Se ejecuta en un proceso aparte con PORT=0 para no chocar con otros puertos
// y para que un cuelgue o una caída no bloqueen el resto de pruebas.
function ejecutar(codigo) {
  return spawnSync(process.execPath, ['--input-type=module', '-e', codigo], {
    env: { ...process.env, PORT: '0' },
    timeout: 8000,
    encoding: 'utf8',
  });
}

test('importar server.js (como hacen las pruebas) no deja el servidor escuchando', () => {
  const r = ejecutar(`await import('./server.js');`);
  assert.equal(r.signal, null, 'el proceso se quedó colgado: server.js escucha al importarlo');
  assert.equal(r.status, 0, r.stderr);
});

test('una URL mal codificada no tumba el servidor y responde 400/404', () => {
  const r = ejecutar(`
    import { crearServidor } from './server.js';
    const s = crearServidor('public');
    await new Promise(ok => s.listen(0, '127.0.0.1', ok));
    const base = 'http://127.0.0.1:' + s.address().port;
    const mala = await fetch(base + '/%E0%A4%A');
    const bien = await fetch(base + '/');
    console.log(JSON.stringify({ mala: mala.status, bien: bien.status }));
    process.exit(0);
  `);
  assert.equal(r.signal, null, 'el proceso no terminó');
  assert.equal(r.status, 0, 'el servidor se cayó: ' + r.stderr.slice(0, 300));
  const { mala, bien } = JSON.parse(r.stdout.trim().split('\n').pop());
  assert.ok(mala === 400 || mala === 404, 'estado inesperado ' + mala);
  assert.equal(bien, 200);
});
