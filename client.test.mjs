import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { connectVaMoon } from './client.mjs';

function fake(callTool) {
  return {
    listTools: async ({ cursor }) => cursor
      ? { tools: [{ name: 'browser_snapshot' }, { name: 'browser_click' }, { name: 'surface_open' }] }
      : { tools: [{ name: 'browser_status' }, { name: 'other_server' }], nextCursor: 'two' },
    callTool
  };
}

test('discovers two pages, limits the tool set and never guesses optional tools', async () => {
  const api = await connectVaMoon(fake(() => assert.fail('unexpected call')));
  assert.equal(api.list().length, 4);
  assert.ok(api.has('surface_open'));
  assert.equal(api.has('other_server'), false);
  await assert.rejects(api.call('browser_product_discover'), /unavailable/);
});
test('preserves MCP error results and sends a snapshot cursor only on request', async () => {
  const deny = { isError: true, content: [{ type: 'text', text: 'Paused' }] };
  const calls = [];
  const api = await connectVaMoon(fake(payload => { calls.push(payload); return deny; }));
  assert.equal(await api.snapshot('t'), deny);
  await api.snapshot('t', 'prev');
  assert.deepEqual(calls[0].arguments, { tab_id: 't', mode: 'interactive' });
  assert.equal(calls[1].arguments.since_snapshot_id, 'prev');
});
test('does not repeat actions after transport failure', async () => {
  let count = 0;
  const api = await connectVaMoon(fake(() => { count++; throw new Error('Disconnected'); }));
  await assert.rejects(api.call('browser_click', { request_id: 'test' }), /Disconnected/);
  assert.equal(count, 1);
});
test('stops on unexpected server or repeating cursors', async () => {
  await assert.rejects(connectVaMoon({ listTools: async () => ({ tools: [] }) }), /unavailable/);
  await assert.rejects(connectVaMoon({ listTools: async () => ({ tools: [], nextCursor: 'a' }) }), /pagination/);
});
