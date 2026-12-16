const test = require("node:test");
const assert = require("node:assert");
const T = require("./tracker.js");

test("adds an event", () => {
  const events = T.addEvent([], "feed", { side: "left" }, 1000);
  assert.strictEqual(events.length, 1);
  assert.strictEqual(events[0].side, "left");
});

test("rejects unknown event types", () => {
  assert.throws(() => T.addEvent([], "bath"));
});

test("time since last feed", () => {
  const events = T.addEvent([], "feed", {}, 1000);
  assert.strictEqual(T.timeSinceLast(events, "feed", 61000), 60000);
  assert.strictEqual(T.timeSinceLast([], "feed"), null);
});

test("next side alternates and ignores bottles", () => {
  let events = T.addEvent([], "feed", { side: "left" }, 1);
  assert.strictEqual(T.nextSide(events), "right");
  events = T.addEvent(events, "feed", { side: "bottle" }, 2);
  assert.strictEqual(T.nextSide(events), "right");
  assert.strictEqual(T.nextSide([]), "left");
});

test("formats durations", () => {
  assert.strictEqual(T.formatDuration(5 * 60000), "5m");
  assert.strictEqual(T.formatDuration(125 * 60000), "2h 5m");
  assert.strictEqual(T.formatDuration(null), "—");
});
