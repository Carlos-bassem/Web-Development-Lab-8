const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

test("GET /api/health returns 200 and status ok", async (t) => {
    const server = app.listen(0, "127.0.0.1");
    t.after(() => new Promise(resolve => server.close(resolve)));
    await new Promise((resolve, reject) => {
        server.once("listening", resolve);
        server.once("error", reject);
    });

    const response = await fetch(
        `http://127.0.0.1:${server.address().port}/api/health`
    );
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { status: "ok" });
});
