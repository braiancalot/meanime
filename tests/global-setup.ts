import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { createServer, type AddressInfo } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

import type { TestProject } from "vitest/node";

import { FAKE_API_KEY, startFakeTmdb } from "./fake-tmdb";

const STARTUP_LIMIT_MS = 30_000;

declare module "vitest" {
  interface ProvidedContext {
    baseUrl: string;
  }
}

async function findFreePort(): Promise<number> {
  const probe = createServer().listen(0);
  await once(probe, "listening");
  const { port } = probe.address() as AddressInfo;
  probe.close();
  await once(probe, "close");
  return port;
}

async function waitForServer(
  server: ChildProcess,
  baseUrl: string,
): Promise<void> {
  const deadline = Date.now() + STARTUP_LIMIT_MS;
  while (Date.now() < deadline && server.exitCode === null) {
    const isUp = await fetch(baseUrl).then(
      () => true,
      () => false,
    );
    if (isUp) return;
    await sleep(100);
  }
  server.kill();
  throw new Error(
    `Expected the server to answer at ${baseUrl} within ${STARTUP_LIMIT_MS} ms (exit code: ${server.exitCode})`,
  );
}

export default async function setup({ provide }: TestProject) {
  const fakeTmdb = await startFakeTmdb();
  const port = await findFreePort();
  const baseUrl = `http://localhost:${port}`;
  // Spawned without npm so that kill() stops the server, not a wrapper process.
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
    {
      stdio: ["ignore", "ignore", "inherit"],
      env: {
        ...process.env,
        TMDB_API_URL: fakeTmdb.url,
        TMDB_API_KEY: FAKE_API_KEY,
      },
    },
  );

  await waitForServer(server, baseUrl);
  provide("baseUrl", baseUrl);

  return () => {
    server.kill();
    fakeTmdb.close();
  };
}
