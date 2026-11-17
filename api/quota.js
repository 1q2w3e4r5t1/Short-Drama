// Vercel serverless function: tells the survey whether a screening group
// (short drama viewers or nonviewers) still has room.
// Each person who finishes the survey leaves a marker file:
//   quota/<group>/<session_id>.json   (written by api/save.js)
// This function counts those markers and compares them with the target.
import { list } from "@vercel/blob";

// Target number of completed participants per group.
// Change the numbers here, or set QUOTA_VIEWER / QUOTA_NONVIEWER in Vercel.
const TARGETS = {
  viewer: Number(process.env.QUOTA_VIEWER) || 45,
  nonviewer: Number(process.env.QUOTA_NONVIEWER) || 45,
};

async function countGroup(group) {
  let count = 0;
  let cursor;
  do {
    const res = await list({ prefix: `quota/${group}/`, cursor, limit: 1000 });
    count += res.blobs.length;
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);
  return count;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }
  const group = String(req.query.group || "");
  if (!(group in TARGETS)) {
    return res.status(400).json({ ok: false, error: "Unknown group" });
  }
  try {
    const count = await countGroup(group);
    const target = TARGETS[group];
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ ok: true, group, count, target, open: count < target });
  } catch (err) {
    console.error("quota check failed", err);
    return res.status(500).json({ ok: false, error: "Storage error" });
  }
}
