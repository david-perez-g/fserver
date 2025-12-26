#!/usr/bin/env bun
import { readdir } from "node:fs/promises";
import { join, resolve, relative, dirname } from "node:path";
import { stat } from "node:fs/promises";

// 1. Determine Root Directory
// If a path is provided in argv, use it. Otherwise, use current working directory.
const rawTargetDir = Bun.argv[2] || ".";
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
            if (!isDir) {
                downloadLink = ` <a href="${href}" download title="Download" class="download-btn">⬇️</a>`;
            }

            return `<li>${icon} <a href="${href}">${entry.name}${suffix}</a>${downloadLink}</li>`;
          })
          .join("\n");

        const parentLink = parentPath
          ? `<li>🔙 <a href="../">Parent Directory</a></li>`
          : "";

        const html = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8">
              <title>Index of ${pathname}</title>
              <style>
                body { font-family: system-ui, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; }
                h1 { border-bottom: 1px solid #ccc; padding-bottom: 0.5rem; }
                ul { list-style: none; padding: 0; }
                li { padding: 0.5rem 0; border-bottom: 1px solid #eee; display: flex; align-items: center; }
                a { text-decoration: none; color: #0070f3; margin-right: auto; margin-left: 0.5rem;}
                a:hover { text-decoration: underline; }
                .download-btn { margin-left: 1rem; margin-right: 0; text-decoration: none; cursor: pointer; }
              </style>
            </head>
            <body>
              <h1>Index of ${pathname}</h1>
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