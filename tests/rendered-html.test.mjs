import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the tower defense demo shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>边界协议 \| 战术塔防 Demo<\/title>/i);
  assert.match(html, /边界协议/);
  assert.match(html, /新游戏/);
  assert.match(html, /NEW OPERATION/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("contains two maps and both deployable unit classes", async () => {
  const game = await readFile(new URL("../app/Game.tsx", import.meta.url), "utf8");
  assert.match(game, /灰港入口/);
  assert.match(game, /折返货场/);
  assert.match(game, /脉冲塔/);
  assert.match(game, /边防卫士/);
  assert.match(game, /tile-high/);
  assert.match(game, /tile-low/);
  assert.match(game, /tile-red-gate/);
  assert.match(game, /tile-blue-gate/);
});
