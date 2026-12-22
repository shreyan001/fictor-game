#!/usr/bin/env node
/**
 * Deterministic Excalidraw architecture renderer for GST Orchestrator.
 * Zero external dependencies (Node.js 18+).
 *
 * Usage:
 *   node render-excalidraw.mjs [input-graph.json] [output.excalidraw]
 * Defaults:
 *   input:  system-graph.json
 *   output: SYSTEM_LIVE.excalidraw
 */

import fs from "node:fs";
import path from "node:path";

const inputPath = process.argv[2] || "system-graph.json";
const outputPath = process.argv[3] || "SYSTEM_LIVE.excalidraw";

if (!fs.existsSync(inputPath)) {
  console.error(`Error: Input graph file not found: ${inputPath}`);
  console.error("Usage: node render-excalidraw.mjs [system-graph.json] [SYSTEM_LIVE.excalidraw]");
  process.exit(1);
}

let graph;
try {
  graph = JSON.parse(fs.readFileSync(inputPath, "utf8"));
} catch (err) {
  console.error(`Error: Failed to parse JSON from ${inputPath}: ${err.message}`);
  process.exit(1);
}

if (!Array.isArray(graph.nodes) || graph.nodes.length === 0) {
  console.error(`Error: ${inputPath} must contain a non-empty "nodes" array.`);
  process.exit(1);
}

const edges = Array.isArray(graph.edges) ? graph.edges : [];

const STATUS_STYLE = {
  verified: { bg: "#d9f2e3", stroke: "#2b6b4a", badge: "VERIFIED" },
  building: { bg: "#fff0d3", stroke: "#9a6700", badge: "BUILDING" },
  blocked:  { bg: "#fde2e1", stroke: "#b42318", badge: "BLOCKED" },
  parked:   { bg: "#edf1f5", stroke: "#64748b", badge: "PARKED" }
};

const BOX_W = 310;
const BOX_H = 122;
const COL_GAP = 130;
const ROW_GAP = 56;
const ORIGIN_X = 60;
const ORIGIN_Y = 148;

let seed = 100;
const nextSeed = () => ++seed;

const baseEl = (overrides) => ({
  angle: 0,
  fillStyle: "solid",
  strokeWidth: 2,
  strokeStyle: "solid",
  roughness: 0,
  opacity: 100,
  groupIds: [],
  frameId: null,
  index: null,
  roundness: { type: 3 },
  seed: nextSeed(),
  version: 1,
  versionNonce: nextSeed(),
  isDeleted: false,
  boundElements: null,
  updated: Date.now(),
  link: null,
  locked: false,
  ...overrides
});

const textEl = (id, x, y, text, fontSize, color) => {
  const safeText = String(text ?? "");
  const lines = safeText.split("\n");
  const maxLen = Math.max(1, ...lines.map((l) => l.length));
  return baseEl({
    id,
    type: "text",
    x,
    y,
    width: Math.round(maxLen * fontSize * 0.56),
    height: Math.round(lines.length * fontSize * 1.3),
    strokeColor: color,
    backgroundColor: "transparent",
    strokeWidth: 1,
    roundness: null,
    fontSize,
    fontFamily: 2,
    text: safeText,
    originalText: safeText,
    textAlign: "left",
    verticalAlign: "top",
    containerId: null,
    autoResize: true,
    lineHeight: 1.25
  });
};

const elements = [
  textEl("doc-title", ORIGIN_X, 34, graph.title || "System Architecture Map", 28, "#172640"),
  textEl(
    "doc-subtitle",
    ORIGIN_X,
    76,
    graph.subtitle || "Green = Verified | Amber = Building | Red = Blocked | Gray = Parked | Dashed = Contract Check",
    15,
    "#526480"
  )
];

// Optional lane headers if provided
if (Array.isArray(graph.lanes)) {
  for (const [idx, label] of graph.lanes.entries()) {
    const x = ORIGIN_X + idx * (BOX_W + COL_GAP);
    elements.push(textEl(`lane-${idx}`, x, ORIGIN_Y - 34, String(label).toUpperCase(), 13, "#64748b"));
  }
}

const positions = new Map();
const seenIds = new Set();

for (const [idx, n] of graph.nodes.entries()) {
  if (!n.id || seenIds.has(n.id)) {
    console.error(`Error: Node at index ${idx} has missing or duplicate id "${n.id}".`);
    process.exit(1);
  }
  seenIds.add(n.id);

  const lane = Number.isFinite(n.lane) ? n.lane : 0;
  const row = Number.isFinite(n.row) ? n.row : idx;
  const x = ORIGIN_X + lane * (BOX_W + COL_GAP);
  const y = ORIGIN_Y + row * (BOX_H + ROW_GAP);
  const style = STATUS_STYLE[n.status] || STATUS_STYLE.parked;

  positions.set(n.id, { x, y, cx: x + BOX_W / 2, cy: y + BOX_H / 2 });

  const headerLine = `${n.title || n.id}  [${style.badge}]`;
  const ownerLine = n.owner ? `Agent: ${n.owner}\n` : "";
  const bodyText = `${ownerLine}${n.detail || ""}`.trim();

  elements.push(
    baseEl({
      id: `box-${n.id}`,
      type: "rectangle",
      x,
      y,
      width: BOX_W,
      height: BOX_H,
      strokeColor: style.stroke,
      backgroundColor: style.bg
    })
  );
  elements.push(textEl(`title-${n.id}`, x + 16, y + 14, headerLine, 16, "#172640"));
  if (bodyText) {
    elements.push(textEl(`detail-${n.id}`, x + 16, y + 46, bodyText, 13, "#3b4b63"));
  }
}

for (const [i, e] of edges.entries()) {
  const a = positions.get(e.from);
  const b = positions.get(e.to);
  if (!a || !b) {
    console.warn(`Warning: Skipping edge #${i} (${e.from} -> ${e.to}) because a node id was not found.`);
    continue;
  }

  const sameCol = a.x === b.x;
  const sx = sameCol ? a.cx : (a.x < b.x ? a.x + BOX_W : a.x);
  const sy = sameCol ? (a.y < b.y ? a.y + BOX_H : a.y) : a.cy;
  const ex = sameCol ? b.cx : (a.x < b.x ? b.x : b.x + BOX_W);
  const ey = sameCol ? (a.y < b.y ? b.y : b.y + BOX_H) : b.cy;
  const dx = ex - sx;
  const dy = ey - sy;

  elements.push(
    baseEl({
      id: `edge-${i}`,
      type: "arrow",
      x: sx,
      y: sy,
      width: Math.abs(dx),
      height: Math.abs(dy),
      strokeColor: e.dashed ? "#64748b" : "#334155",
      backgroundColor: "transparent",
      strokeStyle: e.dashed ? "dashed" : "solid",
      roundness: null,
      points: [[0, 0], [dx, dy]],
      lastCommittedPoint: null,
      startBinding: null,
      endBinding: null,
      startArrowhead: null,
      endArrowhead: "arrow",
      elbowed: false
    })
  );

  if (e.label) {
    const lx = Math.round(sx + dx * 0.44);
    const ly = Math.round(sy + dy * 0.44 - 16);
    elements.push(textEl(`edge-lbl-${i}`, lx, ly, e.label, 12, "#475569"));
  }
}

const scene = {
  type: "excalidraw",
  version: 2,
  source: "gst-orchestrator",
  elements,
  appState: { viewBackgroundColor: "#f8fafc", gridSize: null },
  files: {}
};

const resolvedOut = path.resolve(outputPath);
fs.mkdirSync(path.dirname(resolvedOut), { recursive: true });
fs.writeFileSync(resolvedOut, JSON.stringify(scene, null, 2) + "\n", "utf8");
console.log(`Rendered ${outputPath} (${graph.nodes.length} nodes, ${edges.length} edges, ${elements.length} elements)`);
