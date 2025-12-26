# Product Requirements Document (PRD): fserver

## 1. Overview
`fserver` is a lightweight, command-line interface (CLI) tool designed to serve files from a local directory over HTTP. It provides a simple web interface for navigating directories and downloading files.

## 2. Goals
-   Provide a quick way to share files over the local network or view them in a browser.
-   Minimal setup: zero-config start.
-   Fast and efficient file serving.

## 3. Functional Requirements

### 3.1 CLI Behavior
-   **Command:** `fserver [path]`
-   **Arguments:**
    -   `[path]` (optional): The directory path to serve.
        -   If omitted, defaults to the current working directory (`.`).
        -   Can be an absolute path (e.g., `/home/user/`) or relative path (e.g., `./docs`).
-   **Output:**
    -   On start, print the server URL (e.g., `Listening on http://localhost:3000`).

### 3.2 Web Interface & Routing
-   **Root (`/`):**
    -   Displays a list of files and directories in the served root directory.
-   **Subdirectories (`/subdir/`):**
    -   Displays a list of files and directories in the specific subdirectory.
-   **File Access (`/file.txt` or `/subdir/image.png`):**
    -   Initiates a download or displays the file content (browser default behavior) with correct MIME types.
-   **Invalid Routes:**
    -   Returns a 404 Not Found response if the file or directory does not exist.

### 3.3 Directory Listing UI
-   The listing should distinguish between files and directories.
-   Clicking a directory name navigates to that directory.
-   Clicking a file name opens/downloads the file.
-   (Optional) "Go Back" or "Parent Directory" link.

## 4. Non-Functional Requirements
-   **Performance:** Efficient handling of file streams.
-   **Security:** Restrict access to the specified root directory and its subdirectories (prevent path traversal attacks).
-   **Portability:** Cross-platform support (Linux, macOS, Windows) via the chosen runtime.

## 5. Constraints
-   Port: Default to 3000 (configurable via environment variable or flag in future versions, but fixed for MVP).
