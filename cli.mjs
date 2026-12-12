// Read-only discovery for an already installed, trusted desktop connector.
import { isAbsolute, basename } from 'node:path';
import { stat } from 'node:fs/promises';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { connectVaMoon } from './client.mjs';

const [bridge, ...rest] = process.argv.slice(2);
if (!bridge || rest.length || !isAbsolute(bridge) ||
    !['bridge.mjs','bridge.js'].includes(basename(bridge)) ||
    !(await stat(bridge).catch(() => null))?.isFile()) {
  console.error('Usage: node cli.mjs "/absolute/path/to/your/installed/bridge.mjs"');
  process.exitCode = 2;
} else {
  const client = new Client({name:'vamoon-sdk-inspect',version:'0.1.0'});
  try {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: [bridge, '--no-autostart', '--client', 'vamoon-sdk-inspect'],
      stderr: 'ignore'
    }));
    const api = await connectVaMoon(client);
    console.log(JSON.stringify({ tools: api.list().map(t => t.name).sort() }, null, 2));
  } catch {
    console.error('Could not list tools. Check Node.js, the installed connector and your host settings.');
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}
