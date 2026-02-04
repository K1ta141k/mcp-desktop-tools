import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerScreenshotTools } from "./tools/screenshot.js";
import { registerBrowserTools } from "./tools/browser.js";
import { registerDesktopTools } from "./tools/desktop.js";

const server = new McpServer({
  name: "desktop-tools",
  version: "1.0.0",
});

registerScreenshotTools(server);
registerBrowserTools(server);
registerDesktopTools(server);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("MCP desktop-tools server running on stdio");
