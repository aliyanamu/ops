# OpenAI Foundation Fellowship: Step 1 Unlock (what I did)

Date: 2026-12-12
Page: https://fellowship.sites.openaifoundation.org/application/unlock
Fellows MCP server: https://fellowship.sites.openaifoundation.org/external/mcp
Help / written MCP interview alternative: fellowship@openaifoundation.org

## What the step asks

Before the application form opens, connect an MCP client to the Fellows MCP server and send the one-time unlock code shown on the page. The page then refreshes on its own (or via "Check Now").

The page says the server is Streamable HTTP with a single tool, `unlock_application`, taking only the unlock code. I verified that before sending anything and kept the work away from this repo (CV, profile, tracker data live here).

## What happened

1. Registered the server in Claude Code from a scratch directory only, so career-ops never sees it:
   `claude mcp add --scope local --transport http fellows https://fellowship.sites.openaifoundation.org/external/mcp`
2. The HTTP connection worked, but fetching tools failed: `Invalid result for tools/list: missing required resultType`. The server omits a field the 2026-07-28 protocol revision requires. Their bug, not mine. Claude Code could not list or call the tool.
3. Switched to MCP Inspector, which talks to the server by hand with no LLM in the loop, so prompt injection from tool output is not a concern. It negotiated MCP 2025-11-25 and `tools/list` returned OK.
4. In Inspector the Tools tab showed exactly what the page described:
   - Tools (1): only `unlock_application`
   - Description: "Unlock your Fellows application using the single-use application unlock code shown in the applicant portal."
   - One required argument, `unlock_code`, nothing else
5. Not yet done when this note was written: send the code (see the routine below).

## Unlock code format (example)

Five lowercase words joined by hyphens, for example: `invent-handle-liquid-sway-alert`

Single use. A new code is shown on the unlock page, so copy the current one from there instead of reusing this example.

## Every time: connect and disconnect (MCP Inspector)

Connect
1. Open a terminal outside this repo and run `npx @modelcontextprotocol/inspector`.
2. Open the URL it prints. The session token is fresh each run, so don't reuse an old link, and don't share it.
3. Servers tab: find the `fellows` card. If it is gone, Add Servers, Server ID `fellows`, Transport `streamable-http`, URL `https://fellowship.sites.openaifoundation.org/external/mcp`, Add.
4. Flip the `fellows` toggle to Connected (green dot).
5. Tools tab, List Tools. Confirm it is still only `unlock_application` with one `unlock_code` field.
6. Paste the code, Execute Tool once, then Check Now on the application page.

Disconnect
1. Servers tab: flip the `fellows` toggle to Disconnected.
2. Close the browser tab.
3. Press Ctrl+C in the terminal running the Inspector. Closing the tab alone leaves the process running.

Leave the default servers disconnected. `filesystem-server-default` exposes `/tmp`.

## After unlocking

- Remove the Claude Code registration: `cd` into the scratch directory and run `claude mcp remove fellows` (it was added with local scope, so it only exists for that folder).
- If the unlock call errors, send the error to fellowship@openaifoundation.org and mention the missing `resultType` in `tools/list`.
- The application form content is Step 2.
