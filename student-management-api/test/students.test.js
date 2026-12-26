const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');

let server, base;
before(async () => {
  await new Promise(resolve => { server = createApp().listen(0, '127.0.0.1', resolve); });
  base = 'http://127.0.0.1:' + server.address().port + '/api/students';
});
after(async () => {
  await new Promise(resolve => server.close(resolve));
});
async function request(method, path = '', body) {
  const response = await fetch(base + path, {
    method,
    ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  });
  return { status: response.status, body: await response.json() };
}

test('create, read, update and delete students', async () => {
  const list = await request('GET');
  assert.equal(list.status, 200);
  assert.equal(list.body.length, 2);
  const input = { name: 'Hana Tesfaye', department: 'Computer Science', year: 1 };
  const created = await request('POST', '', input);
  assert.equal(created.status, 201);
  assert.equal(created.body.id, 3);
  assert.deepEqual((await request('GET', '/3')).body, { id: 3, ...input });
  const updated = await request('PUT', '/3', { year: 2 });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.year, 2);
  const deleted = await request('DELETE', '/3');
  assert.equal(deleted.status, 200);
  assert.equal(deleted.body.student.id, 3);
  for (const method of ['GET', 'PUT', 'DELETE']) {
    assert.equal((await request(method, '/3')).status, 404);
  }
});

test('invalid input and missing endpoints return JSON errors', async () => {
  assert.equal((await request('POST', '', { name: 'Test' })).status, 400);
  assert.equal((await request('PUT', '/1', { year: -1 })).status, 400);
  assert.equal((await request('GET', '/1abc')).status, 404);
  const malformed = await fetch(base, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{'
  });
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).error, 'Invalid JSON.');
  assert.equal((await request('GET', '/unknown/path')).status, 404);
});
