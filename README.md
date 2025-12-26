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
    -   `untun`: For creating secure Cloudflare tunnels.

## Features

-   ⚡️ **High Performance:** Powered by Bun.
-   📂 **Directory Listing:** Browse files and subfolders with a clean UI.
-   ⬇️ **File Downloading:** View files or download them directly with a dedicated button.
-   📦 **Folder Zipping:** Download entire directories as ZIP files instantly.
-   🌍 **Online Sharing:** Expose your local server to the internet with `--share`.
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
fserver [path] [flags]
```

*Note: Ensure your Bun bin directory (usually `~/.bun/bin`) is in your system's `$PATH`.*

### Examples

**Serve current directory:**
```bash
fserver
```

**Serve a specific directory:**
```bash
fserver /home/user/Documents
```

**Serve and share online:**
```bash
fserver --share
# Output:
# 📂 Serving files from: /current/dir
# 🚀 Server listening on http://localhost:3000
# 🌍 Online: https://waiting-room-example.trycloudflare.com
```

### Development

To start the development server:

```bash
bun run index.ts [path] [--share]
```