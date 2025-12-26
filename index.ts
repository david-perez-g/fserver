#!/usr/bin/env bun
import { readdir, stat, chmod } from "node:fs/promises";
import { join, resolve, relative, dirname } from "node:path";
import archiver from "archiver";
import { startTunnel } from "untun";
import { tmpdir } from "node:os";

// 1. Determine Root Directory and Flags
const args = Bun.argv.slice(2);
const shareIndex = args.indexOf("--share");
let shouldShare = false;

if (shareIndex !== -1) {
    shouldShare = true;
    args.splice(shareIndex, 1); // Remove flag from args
}

const rawTargetDir = args[0] || ".";
const ROOT_DIR = resolve(process.cwd(), rawTargetDir);

console.log(`📂 Serving files from: ${ROOT_DIR}`);

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    // Decode pathname to handle spaces and special characters
    let pathname = decodeURIComponent(url.pathname);

    // 2. Resolve Local Path
    // Join the requested path with the root directory
    const fullPath = resolve(ROOT_DIR, `.${pathname}`);

    // 3. Security Check (Path Traversal Prevention)
    // Ensure the resolved path is still inside ROOT_DIR
    if (!fullPath.startsWith(ROOT_DIR)) {
      return new Response("Forbidden", { status: 403 });
    }

    try {
      const pathStat = await stat(fullPath);

      // 4. Handle Directory: List Contents
      if (pathStat.isDirectory()) {
        // Handle ZIP Download Request
        if (url.searchParams.has("zip")) {
            const archive = archiver("zip", {
                zlib: { level: 9 } // Sets the compression level.
            });
            
            // Pipe the archive data to the response
            const stream = new ReadableStream({
                start(controller) {
                    archive.on('data', (chunk) => controller.enqueue(chunk));
                    archive.on('end', () => controller.close());
                    archive.on('error', (err) => controller.error(err));
                }
            });

            // Append files from the directory
            archive.directory(fullPath, false);
            archive.finalize();

            const dirName = pathname.split('/').filter(Boolean).pop() || 'root';

            return new Response(stream, {
                headers: {
                    "Content-Type": "application/zip",
                    "Content-Disposition": `attachment; filename="${dirName}.zip"`
                }
            });
        }

        // Ensure directory paths end with / for correct relative links
        if (!pathname.endsWith("/")) {
            return Response.redirect(`${pathname}/`, 302);
        }

        const entries = await readdir(fullPath, { withFileTypes: true });
        
        // Build Parent Link
        const parentPath = pathname === "/" ? null : dirname(pathname.slice(0, -1)) + "/";

        const fileListHtml = entries
          .map((entry) => {
            const isDir = entry.isDirectory();
            const icon = isDir ? "📁" : "📄";
            const suffix = isDir ? "/" : "";
            const href = `${entry.name}${suffix}`;
            
            let downloadLink = "";
            if (isDir) {
                downloadLink = ` <a href="${href}?zip" title="Download folder as ZIP" class="download-btn">📦</a>`;
            } else {
                downloadLink = ` <a href="${href}" download title="Download file" class="download-btn">⬇️</a>`;
            }

            return `<li>${icon} <a href="${href}" class="item-link">${entry.name}${suffix}</a>${downloadLink}</li>`;
          })
          .join("\n");

        const parentLink = parentPath
          ? `<li>🔙 <a href="../" class="item-link">Parent Directory</a></li>`
          : "";

        const html = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8">
              <title>Index of ${pathname}</title>
              <style>
                body { font-family: system-ui, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; }
                h1 { border-bottom: 1px solid #ccc; padding-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center; }
                ul { list-style: none; padding: 0; }
                li { padding: 0.5rem 0; border-bottom: 1px solid #eee; display: flex; align-items: center; }
                .item-link { text-decoration: none; color: #0070f3; flex-grow: 1; margin-left: 0.5rem; }
                .item-link:hover { text-decoration: underline; }
                .download-btn { margin-left: 1rem; text-decoration: none; cursor: pointer; flex-shrink: 0; }
                .header-btn { font-size: 0.9rem; padding: 0.5rem 1rem; background: #0070f3; color: white; border-radius: 4px; text-decoration: none; flex-shrink: 0; }
                .header-btn:hover { background: #0051a2; text-decoration: none; }
              </style>
            </head>
            <body>
              <h1>
                Index of ${pathname}
                <a href="?zip" class="header-btn">📦 Download Directory</a>
              </h1>
              <ul>
                ${parentLink}
                ${fileListHtml}
              </ul>
            </body>
          </html>
        `;

        return new Response(html, {
          headers: { "Content-Type": "text/html" },
        });
      }

      // 5. Handle File: Serve Content
      if (pathStat.isFile()) {
        return new Response(Bun.file(fullPath));
      }

      return new Response("Not Found", { status: 404 });
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            return new Response("404 Not Found", { status: 404 });
        }
        console.error(error);
        return new Response("Internal Server Error", { status: 500 });
    }
  },
});

console.log(`🚀 Server listening on http://localhost:${server.port}`);

if (shouldShare) {
    const start = async (retry = true) => {
        try {
            const tunnel = await startTunnel({ port: server.port });
            if (tunnel) {
                const url = await tunnel.getURL();
                console.log(`🌍 Online: ${url}`);
            }
        } catch (error: any) {
            if (retry && error.code === 'EACCES') {
                console.warn("⚠️ Permission denied for cloudflared. Attempting to fix permissions...");
                // Attempt to fix permissions in the untun temp dir
                const untunDir = join(tmpdir(), "node-untun");
                try {
                     const files = await readdir(untunDir);
                     for (const file of files) {
                        if (file.startsWith("cloudflared")) {
                            await chmod(join(untunDir, file), 0o755);
                        }
                     }
                     console.log("✅ Permissions fixed. Retrying tunnel...");
                     return start(false); // Retry once
                } catch (fixErr) {
                    console.error("❌ Failed to fix permissions:", fixErr);
                }
            }
            console.error("❌ Failed to start tunnel:", error);
        }
    };
    start();
}