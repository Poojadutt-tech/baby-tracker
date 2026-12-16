// Core logic for the baby tracker. No dependencies.
// Works in the browser (window.Tracker) and in Node (module.exports) for tests.

const TYPES = ["feed", "sleep", "diaper"];

function addEvent(events, type, details = {}, now = Date.now()) {
  if (!TYPES.includes(type)) throw new Error("Unknown event type: " + type);
  return [...events, { type, time: now, ...details }];
}

function lastOf(events, type) {
  const matches = events.filter(e => e.type === type);
  return matches.length ? matches[matches.length - 1] : null;
}

function timeSinceLast(events, type, now = Date.now()) {
  const last = lastOf(events, type);
  return last ? now - last.time : null;
}

// Suggests the side to start on, opposite of the last breastfeed.
function nextSide(events) {
  const feeds = events.filter(e => e.type === "feed" && (e.side === "left" || e.side === "right"));
  if (!feeds.length) return "left";
  return feeds[feeds.length - 1].side === "left" ? "right" : "left";
}

function todayTotals(events, now = Date.now()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const today = events.filter(e => e.time >= start.getTime() && e.time <= now);
  return {
    feeds: today.filter(e => e.type === "feed").length,
    sleeps: today.filter(e => e.type === "sleep").length,
    diapers: today.filter(e => e.type === "diaper").length,
  };
}

function formatDuration(ms) {
  if (ms === null) return "—";
  const mins = Math.floor(ms / 60000);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

const Tracker = { TYPES, addEvent, lastOf, timeSinceLast, nextSide, todayTotals, formatDuration };
if (typeof module !== "undefined") module.exports = Tracker;
if (typeof window !== "undefined") window.Tracker = Tracker;
