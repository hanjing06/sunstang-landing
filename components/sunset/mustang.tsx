import type { CSSProperties } from "react";
import "./sunset.css";

// ─────────────────────────────────────────────────────────────
// The galloping mustang: a flat silhouette built like a paper puppet.
//
// Every limb segment is drawn hanging straight down from its own joint at (0,0) and nested in
// the segment above it, so rotating a joint carries everything below it. The gallop itself
// (angles per joint) lives in sunset.css; the shapes live here. Faces right, 340 × 200 box,
// ground at y=200.
// ─────────────────────────────────────────────────────────────

/**
 * Where each leg is in the stride (0–1), i.e. its footfall order: near hind, far hind, near fore,
 * far fore, then all four off the ground.
 */
const PHASE = { nearHind: 0, farHind: 0.1, nearFore: 0.34, farFore: 0.46 };

const at = (phase: number) => ({ "--phase": phase }) as CSSProperties;

const HOOF = "M-3.4-2 L-3.6 7 L-6.5 16 L7 16 L3.8 6 L3.4-2Z";

function HindLeg({ x, y, phase }: { x: number; y: number; phase: number }) {
  return (
    <g transform={`translate(${x} ${y})`} style={at(phase)}>
      <g className="ms-joint ms-thigh">
        <path d="M-25-14 C-31 6-17 30-9 45 A9 9 0 0 0 9 45 C19 32 31 8 24-14Z" />
        <g transform="translate(0 44)">
          <g className="ms-joint ms-gaskin">
            <path d="M-9-3 C-12 12-8 28-7.5 38 L-6 44 L5 44 C5 30 11 14 9.5-3Z" />
            <g transform="translate(-1 41)">
              <g className="ms-joint ms-hind-cannon">
                <path d="M-6-4 L-3.8 14 L-4.2 36 L4 36 L3.8 12 L5.5-3Z" />
                <g transform="translate(0 35)">
                  <path className="ms-joint ms-hind-hoof" d={HOOF} />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function ForeLeg({ x, y, phase }: { x: number; y: number; phase: number }) {
  return (
    <g transform={`translate(${x} ${y})`} style={at(phase)}>
      <g className="ms-joint ms-forearm">
        <path d="M-14-14 C-15 6-7 26-5.5 46 A5.5 5.5 0 0 0 5.5 46 C6 28 14 8 14-12Z" />
        <g transform="translate(0 46)">
          <g className="ms-joint ms-fore-cannon">
            <path d="M-5-3 L-3.5 12 L-4 32 L4 32 L3.5 12 L5-3Z" />
            <g transform="translate(0 31)">
              <path className="ms-joint ms-fore-hoof" d={HOOF} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/** Place inside an <svg>. Takes its colour from `currentColor`; the far legs use `farClassName`. */
export default function Mustang({ farClassName = "" }: { farClassName?: string }) {
  return (
    <g className="ms-horse" fill="currentColor">
      <g className="ms-body">
        <g className={farClassName} fill="currentColor">
          <HindLeg x={104} y={78} phase={PHASE.farHind} />
          <ForeLeg x={203} y={100} phase={PHASE.farFore} />
        </g>

        <g transform="translate(74 62)">
          <g className="ms-joint ms-tail">
            <path d="M4-8 C-14-20-34-14-48-4 C-60 4-70 4-82-2 C-76 8-66 13-56 13 C-64 18-72 19-80 17 C-68 27-50 26-38 18 C-42 25-48 29-54 31 C-34 32-16 20 2 10Z" />
          </g>
        </g>

        {/* Barrel: croup, back, withers, chest, belly */}
        <path d="M70 66 C76 50 98 46 116 51 C134 57 150 57 168 48 C184 42 206 50 218 70 C226 86 222 106 206 116 C190 124 168 126 148 122 C130 118 118 114 104 114 C82 114 62 92 70 66Z" />

        <g transform="translate(192 74)">
          <g className="ms-joint ms-neck">
            {/* Neck, head and ear */}
            <path d="M-34-24 C-14-38 12-58 36-72 L39-86 C44-83 47-78 48-72 C56-70 62-65 67-58 L92-34 C97-29 97-22 92-18 C88-14 82-15 77-18 C68-22 60-26 52-27 C44-26 40-18 37-8 C34 6 32 18 24 30 C6 40-22 20-34-24Z" />
            {/* Mane: flame licks, after the team's logo */}
            <path className="ms-joint ms-mane" d="M42-74 C28-84 10-82-4-72 C4-72 8-70 12-67 C-4-70-20-62-32-50 C-22-52-16-50-12-47 C-26-46-40-38-48-26 C-38-29-30-28-24-24 C-10-22 10-36 24-50 C34-58 40-66 42-74Z" />
          </g>
        </g>

        <HindLeg x={94} y={78} phase={PHASE.nearHind} />
        <ForeLeg x={200} y={100} phase={PHASE.nearFore} />
      </g>
    </g>
  );
}
