# fserver

A simple, fast HTTP file server CLI built with Bun.

## Tech Stack

-   **Runtime:** [Bun](https://bun.sh/) (Fast JavaScript/TypeScript runtime)
-   **Language:** TypeScript
-   **Core Modules:**
    -   `Bun.serve`: For the HTTP server.
    -   `Bun.file`: For efficient file reading and MIME type handling.
    -   `node:path` / `node:fs`: For file system traversal and path resolution.
    -   `archiver`: For on-the-fly ZIP generation.

## Features

-   ⚡️ **High Performance:** Powered by Bun.
-   📂 **Directory Listing:** Browse files and subfolders with a clean UI.
-   ⬇️ **File Downloading:** View files or download them directly with a dedicated button.
-   📦 **Folder Zipping:** Download entire directories as ZIP files instantly.
-   🛡️ **Secure:** Path traversal protection (sandboxed to serving directory).
-   🖥️ **CLI Tool:** Zero-config usage from any directory.

## Usage

### Global Installation

To use `fserver` from any directory on your system, you can link it globally using Bun:

1. Clone or navigate to the project directory.
2. Run the link command:
   ```bash
   bun link
   ```

Now you can run the server anywhere:

```bash
fserver [path]
```

*Note: Ensure your Bun bin directory (usually `~/.bun/bin`) is in your system's `$PATH`.*

### Development

To start the development server:

```bash
bun run index.ts [path]
```

Examples:

```bash
# Serve current directory
bun run index.ts

# Serve specific directory
bun run index.ts /home/user/Documents
```
