import type { Ref } from "react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/format";
import { roomName } from "./labels";
import { symbols } from "./symbols";
import { CM_PER_FT, WALL, symSize, type Item, type Plan, type Room } from "./model";

export type Selection = { kind: "room" | "item"; id: string } | null;

const INK = "#14171A";
const PLASTER = "#F1ECE2";
const BRICK = "#C9402A";
const FLOOR: Record<Room["type"], string> = {
  living: "#EADFC8",
  dining: "#EFE3C9",
  bedroom: "#E8E1D2",
  kitchen: "#E9DABA",
  bath: "#D3E2DE",
  balcony: "#DDE8D8",
  corridor: "#F6F2EA",
  other: "#ECE6DA",
};
const FONT = '"Hind Siliguri","Nirmala UI","Noto Sans Bengali",sans-serif';
const num = (n: number) => String(Math.round(n * 10) / 10);

function itemBox(it: Item) {
  if (it.kind === "sym") {
    const s = symSize(it.sym!);
    return { w: s.w, h: s.h };
  }
  return { w: it.len, h: 1.6 };
}

function ItemShape({ it }: { it: Item }) {
  if (it.kind === "sym") {
    const s = symbols[it.sym!];
    return (
      <g
        transform={`scale(${1 / CM_PER_FT}) translate(${-s.w / 2} ${-s.h / 2})`}
        dangerouslySetInnerHTML={{ __html: s.svg }}
      />
    );
  }
  const h = it.len / 2;
  return (
    <>
      <rect x={-h} y={-0.4} width={it.len} height={0.8} fill={PLASTER} />
      {it.kind === "door" && (
        <>
          <line x1={-h} y1={0} x2={-h} y2={it.len} stroke={INK} strokeWidth={0.14} />
          <path d={`M${h} 0A${it.len} ${it.len} 0 0 1 ${-h} ${it.len}`} fill="none" stroke={BRICK} strokeWidth={0.08} />
        </>
      )}
      {it.kind === "window" && (
        <>
          <rect x={-h} y={-0.25} width={it.len} height={0.5} fill="none" stroke={INK} strokeWidth={0.1} />
          <line x1={-h} y1={0} x2={h} y2={0} stroke={BRICK} strokeWidth={0.08} />
        </>
      )}
    </>
  );
}

/** Labels sit where the auto-furnishing leaves free space: bedrooms bottom-right, baths bottom, others top-left. */
function RoomLabel({ r, name }: { r: Room; name: string }) {
  const area = `${Math.round(r.w * r.h)} sq ft`;
  const detailed = r.w >= 10.5 && (r.type === "living" || r.type === "bedroom" || r.type === "balcony");
  const sub = detailed ? `${num(r.w)}′ × ${num(r.h)}′ · ${area}` : area;
  let x = r.x + WALL + 0.4, y = r.y + WALL + 1.1, anchor: "start" | "end" = "start", subY = y + 0.9;
  if (r.type === "bedroom") { x = r.x + r.w - WALL - 0.4; y = r.y + r.h - WALL - 1.5; anchor = "end"; subY = y + 0.9; }
  if (r.type === "kitchen") { x = r.x + r.w - WALL - 0.4; anchor = "end"; }
  if (r.type === "bath") { x = r.x + 3.3; y = r.y + r.h - WALL - 1.5; subY = y + 0.9; }
  const halo = { stroke: FLOOR[r.type], paintOrder: "stroke" as const };
  return (
    <g pointerEvents="none" textAnchor={anchor}>
      <text x={x} y={y} fontSize={0.95} fontWeight={700} fill={INK} strokeWidth={0.3} {...halo}>{name}</text>
      <text x={x} y={subY} fontSize={0.7} fill={INK} strokeWidth={0.25} {...halo}>{sub}</text>
    </g>
  );
}

export function PlanSvg({ plan, selection, svgRef }: { plan: Plan; selection: Selection; svgRef?: Ref<SVGSVGElement> }) {
  const t = useI18n().dict.floorplan;
  const pad = 3;
  const vbH = plan.d + pad * 2 + 2.5;
  const areaSqft = Math.round(plan.w * plan.d);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${-pad} ${-pad} ${plan.w + pad * 2} ${vbH}`}
      className="block h-auto w-full touch-none select-none rounded-md border-2 border-ink bg-plaster"
      fontFamily={FONT}
      role="img"
      aria-label={fmt(t.svg.ariaLabel, { w: plan.w, d: plan.d })}
    >
      <rect x={-pad} y={-pad} width={plan.w + pad * 2} height={vbH} fill={PLASTER} />

      {plan.rooms.map((r) => (
        <rect key={r.id} data-sel="room" data-id={r.id} x={r.x} y={r.y} width={r.w} height={r.h} fill={FLOOR[r.type]} stroke={INK} strokeWidth={WALL} strokeLinejoin="miter" style={{ cursor: "move" }} />
      ))}

      {plan.items.filter((i) => i.kind !== "sym").map((it) => (
        <g key={it.id} data-sel="item" data-id={it.id} transform={`translate(${it.x} ${it.y}) rotate(${it.rot})`} style={{ cursor: "move" }}>
          <ItemShape it={it} />
          <rect x={-it.len / 2} y={-0.8} width={it.len} height={1.6} fill="transparent" />
        </g>
      ))}

      {plan.items.filter((i) => i.kind === "sym").map((it) => {
        const b = itemBox(it);
        return (
          <g key={it.id} data-sel="item" data-id={it.id} transform={`translate(${it.x} ${it.y}) rotate(${it.rot})`} style={{ cursor: "move" }}>
            <ItemShape it={it} />
            <rect x={-b.w / 2} y={-b.h / 2} width={b.w} height={b.h} fill="transparent" />
          </g>
        );
      })}

      {plan.rooms.map((r) => r.type !== "corridor" && <RoomLabel key={`l${r.id}`} r={r} name={roomName(r, t)} />)}

      <text x={plan.w / 2} y={-1.2} fontSize={0.9} textAnchor="middle" fill={INK}>{num(plan.w)}′</text>
      <text x={-1.4} y={plan.d / 2} fontSize={0.9} textAnchor="middle" fill={INK} transform={`rotate(-90 -1.4 ${plan.d / 2})`}>{num(plan.d)}′</text>
      <text x={plan.w / 2} y={plan.d + 2.4} fontSize={0.9} textAnchor="middle" fill={INK}>{fmt(t.svg.total, { area: areaSqft })}</text>
      <text x={plan.w / 2} y={plan.d + 4.3} fontSize={0.75} textAnchor="middle" fill={BRICK}>{t.svg.disclaimer}</text>

      {selection?.kind === "room" && (() => {
        const r = plan.rooms.find((x) => x.id === selection.id);
        if (!r) return null;
        return (
          <g data-ui>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="none" stroke={BRICK} strokeWidth={0.2} strokeDasharray="0.6 0.4" pointerEvents="none" />
            <rect data-handle={r.id} x={r.x + r.w - 0.8} y={r.y + r.h - 0.8} width={1.6} height={1.6} fill={BRICK} style={{ cursor: "nwse-resize" }} />
          </g>
        );
      })()}
      {selection?.kind === "item" && (() => {
        const it = plan.items.find((x) => x.id === selection.id);
        if (!it) return null;
        const b = itemBox(it);
        return (
          <g data-ui transform={`translate(${it.x} ${it.y}) rotate(${it.rot})`} pointerEvents="none">
            <rect x={-b.w / 2 - 0.2} y={-b.h / 2 - 0.2} width={b.w + 0.4} height={b.h + 0.4} fill="none" stroke={BRICK} strokeWidth={0.15} strokeDasharray="0.5 0.3" />
          </g>
        );
      })()}
    </svg>
  );
}
