const assert = require("node:assert/strict");
const { test } = require("node:test");
const cheerio = require("cheerio");

require("ts-node/register");
const { redisClient } = require("../src/api/lib/redisClient");
const { RESULTS_BY_DATE_URL } = require("../src/api/results/_constants");
const { getResultsToday } = require("../src/api/v2/results/results-controller");
const {
	acquireLock,
	cacheData,
	getCachedData,
} = require("../src/api/v2/results/results.cache");
const { isAFutureDate, isToday } = require("../src/api/v2/results/utils/date");

const midnight = Date.parse("2026-12-31T16:00:00Z"); // January 1 in Manila

function mockRedis(t) {
	const store = new Map();
	t.mock.method(redisClient, "get", async (key) => store.get(key) ?? null);
	t.mock.method(redisClient, "set", async (key, value, options) => {
		if (options?.NX && store.has(key)) return null;
		store.set(key, value);
		return "OK";
	});
	t.mock.method(redisClient, "del", async (key) => store.delete(key));
	return store;
}

test("today reads the dated page and keeps pending draws at Manila midnight", async (t) => {
	t.mock.timers.enable({ apis: ["Date"], now: midnight });
	const store = mockRedis(t);
	const table = (game, day, value) => `
    <figure><table>
      <thead><tr><th>${game}</th><th>January ${day}, 2027</th></tr></thead>
      <tbody><tr><td>2 PM</td><td>${value}</td></tr></tbody>
    </table></figure>`;
	const fromURL = t.mock.method(cheerio, "fromURL", async () =>
		cheerio.load(`<div class="post_content">
      ${table("2D Lotto", 1, "Stand by…")}
      ${table("3D Lotto", 1, "Stand by…")}
      ${table("2D Lotto", 8, "other Friday")}
    </div>`),
	);
	const send = t.mock.fn();
	await getResultsToday({}, { status: () => ({ send }) });

	assert.equal(
		fromURL.mock.calls[0].arguments[0],
		`${RESULTS_BY_DATE_URL}january-1-2027/`,
	);
	assert.deepEqual(send.mock.calls[0].arguments[0], {
		date: "january-1-2027",
		results: {
			"2D Lotto": { "2 PM": "Stand by…" },
			"3D Lotto": { "2 PM": "Stand by…" },
		},
	});
	assert.equal(store.size, 0);
});

test("yesterday's live cache and lock do not carry over to today", async (t) => {
	t.mock.timers.enable({ apis: ["Date"], now: midnight - 1000 });
	mockRedis(t);
	const yesterday = { date: "december-31-2026", results: {} };
	assert.equal(isToday(yesterday.date), true);
	await cacheData(yesterday);
	await acquireLock(yesterday.date);
	t.mock.timers.tick(1000);

	const today = "january-1-2027";
	assert.equal(await getCachedData(today), null);
	assert.ok(await acquireLock(today));
	assert.equal(isAFutureDate(today), true);
	assert.equal(isAFutureDate("january-2-2027"), false);
});
