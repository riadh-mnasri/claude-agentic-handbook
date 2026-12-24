# 15. What's new

Update of December 24, 2026. Official sources: [Claude changelog](https://claude.com/changelog), [Claude Code changelog](https://code.claude.com/docs/en/changelog), [MCP blog](https://blog.modelcontextprotocol.io/).

## Week of December 17 to 24, 2026

- **Claude Opus 5.6 and Claude Sonnet 5.6** (December 21): new Opus and Sonnet models, IDs `claude-opus-5-6` and `claude-sonnet-5-6`, at the same price as the 5.5 models. On Enterprise they are off by default. [Announcement](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6).
- **Check before migrating**: on both models, structured outputs and `strict: true` no longer guarantee a schema match. A response that cannot match ends with `schema_enforcement_failed` (a 400 error on Amazon Bedrock). See [chapter 4](04-agent-loop-and-tools.md). [Details](https://claude.com/changelog/structured-outputs-v2).
- **Thinking**: it is always on in Sonnet 5.6, and `thinking.type: "between_tools"` returns a 400 error. Thinking summaries arrive in one block, without streaming, on both models. [Details](https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on).
- **MCP**: Skills delivered by an MCP server are GA (December 18). The Messages API MCP connector passes on images returned by a tool (beta, `mcp-client-2026-11-21` header). See [chapter 8](08-mcp.md).
- **Claude Code 2.1.349 to 2.1.358**: `/code-review --stack` for a stack of branches, deny and ask rules on one MCP tool parameter, up to 64 subagents at once, Medium effort by default on Opus 5.6 and Sonnet 5.6. See [chapter 9](09-claude-code.md).
- **Files and connectors** GA (December 18): Claude sends a file to a connected app or saves one the app offers.
- **Deadlines**: the experimental advisor in Claude Code turns off on January 5, 2027. Auto mode will require Claude Code 2.1.345 or later from February 16, 2027. [Details](https://claude.com/changelog/auto-mode-changes-february-16).

## Week of December 9 to 16, 2026

- **Async tools GA** (API, December 9): Claude keeps working while a long tool runs and receives the result later. **Auto mode for custom tools** in Managed Agents is in beta. See [chapter 10](10-agent-sdk-and-managed-agents.md).
- **OpenTelemetry for the Claude Platform GA** and **Rust SDK in public beta** (December 16). See [chapter 13](13-production.md).
- **MCP events** in Claude Code (beta, December 15): the agent reacts to events from an MCP server. **MCP tunnels** GA on Claude Enterprise (December 16) to reach servers inside a private network. See [chapter 8](08-mcp.md).
- **Claude Code 2.1.346 to 2.1.348**: `/eval-builder` (beta) to evaluate `/code-review`, refusal of dangerous `rm` commands, attachments in the `UserPromptSubmit` hook, `sandbox.allowNewRepositories` on macOS. See [chapter 9](09-claude-code.md).
- **Voice conversations in Claude Code** (beta) and **SSH sessions GA** in Claude Desktop's Code tab (December 15).
- **Claude Duet** leaves preview (December 10): a proactive work agent on Pro, Max, Ultra and Team.
- **Sign in with Claude** (beta, December 16): sign in to supported plugins with a Claude account.
- **Auto model router** (Enterprise beta, December 14): picks the model and effort for each new chat.

## Week of December 1 to 8, 2026

- **Managed Agents on Amazon Bedrock** (beta, December 1) and the **Anthropic Terraform provider** (beta, December 3).
- **Computer use in Claude Code** (Team and Enterprise beta, December 4). See [chapter 4](04-agent-loop-and-tools.md).
- **Workload Authorization Grant** (beta, December 8): short-lived credentials per agent. See [chapter 11](11-guardrails-and-security.md).
- `lockedEffortLevel` to lock the effort level across an organization (2.1.340); sandboxed commands no longer read SSH and cloud credentials (2.1.341).
- **Claude Tag in Slack** GA on Team and Enterprise (December 8).

## Models

The current lineup: Fable 5.2 and Mythos 5.2 (November 9), Opus 5.6 and Sonnet 5.6 (December 21), Haiku 5.5. Opus 5.5 and Sonnet 5.5 remain available. Claude Sonnet 4.5 was retired on November 30.

## Across the ecosystem

- The next MCP specification revision is targeted for March 30, 2027, followed by a six-month cadence (late March, late September).
- On December 7, OpenAI, Microsoft, NVIDIA and Notion signed an "Interoperable Context" open letter in favor of MCP, AGENTS.md and Agent Skills. It is a commitment, not a specification yet.

Back to the [learning path](00-learning-path.md).
