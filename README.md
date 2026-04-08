# unforced-agi

Public CLI tooling for the **UnforcedAGI** personal agent framework.

> Early days. This is a placeholder scaffold — the tooling grows as needed.

## Concept

UnforcedAGI is a pattern for running a single Claude Code session as your personal primary agent: one conversation that coordinates everything across your projects, leveraging:

- **[Agent Teams](https://code.claude.com/docs/en/agent-teams)** — native Claude Code feature for spawning collaborating teammates in split-pane tmux sessions
- **Subagents** — persistent specialist role definitions (`.claude/agents/*.md`) that double as on-demand helpers and team roles
- **Knowledge graph as memory** — something like [Parachute Vault](https://github.com/ParachuteComputer/parachute-vault) or another MCP-accessible note store
- **GitHub issues as handoffs** — rather than doing all coding inline, brainstorm issues for dedicated coding sessions
- **Scheduled routines** — morning digests, weekly reviews, proactive check-ins

A user's personal instance lives in `~/UnforcedAGI/` (a separate private repo) and uses the tooling from this package.

## Install

```bash
bun install -g github:Unforced-Dev/unforced-agi
```

## Usage

```bash
unforced-agi launch    # start (or attach to) your UnforcedAGI session in tmux
unforced-agi help      # show help
unforced-agi version   # show version
```

`launch` creates a tmux session named `unforcedagi` rooted at `~/UnforcedAGI`,
runs `claude` inside it, and attaches your terminal. Detach any time with
`Ctrl-b d` — the session keeps running in the background. Run `launch` again
to reattach. Requires `tmux` and `claude` on your `PATH`, and `~/UnforcedAGI`
to exist.

## Roadmap

- [ ] `unforced-agi init` — scaffold a new `~/UnforcedAGI/` directory for a user
- [ ] Starter subagent library
- [ ] Vault helpers (state note writers, daily digest routines)
- [ ] Scheduled routine templates
- [ ] Teammate spawn helpers with working-directory support

## Philosophy

Don't overengineer. Reuse Claude Code's native capabilities. Prefer "one solid agent with memory" over "swarm of loosely-coupled workers." Deep code work doesn't need a framework — it just needs good issues and a focused session.

## License

MIT
