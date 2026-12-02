// Cross-platform QA runner: start the static server, run the served checks
// (link check + accessibility), then shut the server down cleanly.
// Avoids start-server-and-test, whose Windows teardown relies on wmic.exe
// (removed from modern Windows). Works on both local Windows and Linux CI.

import { spawn } from "node:child_process";

const PORT = 8080;
const BASE = `http://localhost:${PORT}/`;
const isWin = process.platform === "win32";

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server did not respond at ${url} within ${timeoutMs}ms`);
}

function killTree(child) {
  if (!child.pid) return Promise.resolve();
  if (isWin) {
    // Wait for taskkill to finish so the whole tree is gone before we exit.
    return new Promise((resolve) => {
      const tk = spawn("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
      });
      tk.on("exit", () => resolve());
      tk.on("error", () => resolve());
    });
  }
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    try {
      child.kill("SIGTERM");
    } catch {
      // already gone
    }
  }
  return Promise.resolve();
}

const server = spawn(
  "npx",
  ["http-server", ".", "-p", String(PORT), "-s", "-c-1"],
  { stdio: "ignore", shell: isWin, detached: !isWin },
);

let exitCode = 1;
try {
  await waitForServer(BASE);
  exitCode = await new Promise((resolve) => {
    const checks = spawn("npm", ["run", "qa:served"], {
      stdio: "inherit",
      shell: isWin,
    });
    checks.on("exit", (code) => resolve(code ?? 1));
    checks.on("error", () => resolve(1));
  });
} catch (err) {
  console.error(err.message);
  exitCode = 1;
} finally {
  await killTree(server);
}

process.exit(exitCode);
