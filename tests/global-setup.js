import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const port = 3001;

async function waitForServer(url) {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  throw new Error(`O servidor não respondeu em ${url}`);
}

export default async function setup({ provide }) {
  if (existsSync(".env.development")) {
    process.loadEnvFile(".env.development");
  }

  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", String(port)],
    { stdio: "inherit" },
  );
  const baseUrl = `http://localhost:${port}`;

  await waitForServer(baseUrl);
  provide("baseUrl", baseUrl);

  return () => server.kill();
}
