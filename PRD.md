# Product Requirements Document (PRD): fserver

## 1. Overview
`fserver` is a lightweight, command-line interface (CLI) tool designed to serve files from a local directory over HTTP. It provides a simple web interface for navigating directories, downloading individual files, and downloading entire directories as ZIP archives. It also supports instant online sharing via secure tunnels.

## 2. Goals
-   Provide a quick way to share files over the local network or view them in a browser.
-   Minimal setup: zero-config start.
-   Fast and efficient file serving.
-   Easy downloading of content (single files or bulk folders).
-   **Instant Online Access:** Share files with anyone over the internet without port forwarding.

## 3. Functional Requirements

### 3.1 CLI Behavior
-   **Command:** `fserver [path] [flags]`
-   **Arguments:**
    -   `[path]` (optional): The directory path to serve.
        -   If omitted, defaults to the current working directory (`.`).
    -   `--share`: Starts a secure public tunnel to the local server.
-   **Output:**
    -   On start, print the server URL (e.g., `Listening on http://localhost:3000`).
    -   If `--share` is used, print the public URL (e.g., `🌍 Online: https://fancy-name.trycloudflare.com`).

### 3.2 Web Interface & Routing
-   **Root (`/`):**
    -   Displays a list of files and directories in the served root directory.
-   **Subdirectories (`/subdir/`):**
    -   Displays a list of files and directories in the specific subdirectory.
-   **File Access (`/file.txt` or `/subdir/image.png`):**
    -   Initiates a download or displays the file content (browser default behavior) with correct MIME types.
-   **Directory ZIP Download (`/subdir/?zip`):**
    -   Generates and streams a ZIP archive of the requested directory.
-   **Invalid Routes:**
    -   Returns a 404 Not Found response if the file or directory does not exist.

### 3.3 Directory Listing UI
-   The listing should distinguish between files and directories using icons (📄 for files, 📁 for directories).
-   **Navigation:** Clicking a directory name navigates to that directory.
-   **File Actions:**
    -   Click name: View/Open file.
    -   Click ⬇️ button: Force download file.
-   **Folder Actions:**
    -   Click name: Enter folder.
    -   Click 📦 button: Download folder as ZIP.
-   **Header Actions:**
    -   "Download Directory" button to download the current view as ZIP.
-   **Layout:** Clean list with right-aligned download actions.
-   "Parent Directory" link to navigate up.

## 4. Non-Functional Requirements
-   **Performance:** Efficient handling of file streams and on-the-fly ZIP generation.
-   **Security:** Restrict access to the specified root directory and its subdirectories (prevent path traversal attacks).
-   **Portability:** Cross-platform support (Linux, macOS, Windows) via the chosen runtime.

## 5. Constraints
-   Port: Default to 3000.
