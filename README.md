# fserver

A simple, fast HTTP file server CLI built with Bun.

## Tech Stack

-   **Runtime:** [Bun](https://bun.sh/) (Fast JavaScript/TypeScript runtime)
-   **Language:** TypeScript
-   **Core Modules:**
    -   `Bun.serve`: For the HTTP server.
    -   `Bun.file`: For efficient file reading and MIME type handling.
    -   `node:path` / `node:fs`: For file system traversal and path resolution.

## Features

-   ⚡️ Powered by Bun for high performance.
-   📂 Directory listing (files and subfolders).
-   ⬇️ File serving/downloading.
-   🛡️ Path traversal protection (sandboxed to serving directory).

## Usage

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

## Features