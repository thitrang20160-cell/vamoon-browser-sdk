// Accept an already connected, trusted MCP Client. The host owns its transport and consent UI.
export async function connectVaMoon(client) {
  const tools = new Map();
  const seen = new Set();
  let cursor;
  do {
    if (seen.has(cursor) || seen.size >= 100) throw new Error('Invalid MCP tools pagination');
    seen.add(cursor);
    const page = await client.listTools(cursor ? { cursor } : {});
    for (const tool of page.tools) {
      if (/^(browser_|surface_)/.test(tool.name)) tools.set(tool.name, tool);
    }
    cursor = page.nextCursor;
  } while (cursor);
  if (!tools.has('browser_status') || !tools.has('browser_snapshot')) {
    throw new Error('VaMoon browser tools unavailable');
  }

  async function call(name, args = {}) {
    if (!tools.has(name)) throw new Error('Tool unavailable: ' + name);
    // Never retry a call. If a write has no receipt, the host must resolve it first.
    return client.callTool({ name, arguments: args });
  }
  return Object.freeze({
    list: () => Array.from(tools.values()),
    has: name => tools.has(name),
    call,
    snapshot(tabId, since) {
      return call('browser_snapshot', {
        tab_id: tabId, mode: 'interactive', ...(since ? { since_snapshot_id: since } : {})
      });
    }
  });
}
