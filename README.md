# Plugin Managed Blog Engine

A small TypeScript demo that shows a blog engine which processes content through a chain of plugins.

## Overview
- Core engine: [`BlogEngine`](blogEngine.ts) processes content through a [`PluginManager`](pluginManager.ts).
- Plugins implement the [`Plugin`](types.ts) interface and are registered at runtime.
- Example plugins are in the `plugins/` folder.

## Quick start

Prerequisites:
- Node.js (or Deno)

Run with ts-node (Node):
1. Install dev deps (if needed):
   ```sh
   npm install --save-dev typescript ts-node @types/node