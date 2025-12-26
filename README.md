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
-   📦 **Standalone Binary:** Can be compiled into a single executable with no dependencies.

## Usage

### Global Installation (Source)

If you have Bun installed, you can link the project globally:

```bash
git clone <repository-url>
cd fserver
bun install
bun link
```

Now you can run:
```bash
fserver
```

### Distribution (Standalone Binary)

You can compile `fserver` into a standalone executable that works without installing Bun or any dependencies.

**1. Build the binary:**
```bash
bun run build
```

This will create an executable file named `fserver` in the project root.

**2. Usage:**
You can move this file anywhere on your system (e.g., `/usr/local/bin`) or share it with others.

```bash
./fserver
# or
./fserver --share
```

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
