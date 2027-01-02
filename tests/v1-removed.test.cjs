const assert = require("node:assert/strict");
const { test } = require("node:test");
const express = require("express");

require("ts-node/register");
const { routerSetup } = require("../src/startup/router");

test("v1 links are gone and the unversioned today link goes to v2", async (t) => {
	const app = express();
	routerSetup(app);
	const server = app.listen(0);
	t.after(() => server.close());
	const get = (path) =>
		fetch(`http://localhost:${server.address().port}${path}`, {
			redirect: "manual",
		});

	for (const path of ["results/today", "results/april-6-2022/2d-lotto", "docs"])
		assert.equal((await get(`/api/v1/${path}`)).status, 410);
	assert.equal(
		(await get("/api/results/today")).headers.get("location"),
		"/api/v2/results/today",
	);
});
