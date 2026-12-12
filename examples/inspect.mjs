import { connectVaMoon } from '../client.mjs';

// The caller must obtain a trusted MCP client and a tab the user has approved.
export async function inspectTab(client, approvedTabId) {
  const va = await connectVaMoon(client);
  const status = await va.call('browser_status');
  if (status.isError || status.structuredContent?.paused !== false) {
    return { paused: true };
  }
  const shot = await va.snapshot(approvedTabId);
  if (shot.isError || !Array.isArray(shot.structuredContent?.elements)) {
    return { unavailable: true };
  }
  return {
    elements: shot.structuredContent.elements.length,
    productDiscovery: va.has('browser_product_discover')
  };
}
