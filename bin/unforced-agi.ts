#!/usr/bin/env bun
// unforced-agi — CLI for the UnforcedAGI personal agent framework
// https://github.com/Unforced-Dev/unforced-agi

const VERSION = "0.0.1";

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "--help" || command === "-h") {
    console.log(`unforced-agi ${VERSION}

A framework for running a single Claude Code session as your personal
primary agent — coordinating work across projects via Agent Teams,
subagents, and knowledge graph memory.

Commands:
  version    Show version
  help       Show this help

(More commands will be added as needed. Currently a placeholder scaffold.)

Learn more: https://github.com/Unforced-Dev/unforced-agi
`);
    return;
  }

  if (command === "version" || command === "--version" || command === "-v") {
    console.log(VERSION);
    return;
  }

  console.error(`Unknown command: ${command}`);
  console.error(`Run 'unforced-agi help' for usage.`);
  process.exit(1);
}

main();
