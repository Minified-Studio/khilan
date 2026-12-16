"use client";

import { useEffect, useRef, useState } from "react";
import { PlanSvg, type Selection } from "./PlanSvg";
import { symbols } from "./symbols";
import {
  generatePlan, round05, roomTypes, totalArea, uid,
  type GenOptions, type Item, type Plan, type Room, type RoomType,
} from "./model";
import { NumberField } from "@/features/tools/fields";
import { whatsappLink } from "@/lib/site";

const STORAGE_KEY = "khilan-floorplan-v1";
const DEFAULTS: GenOptions = { w: 26, d: 40, beds: 2, baths: 2, dining: true, balcony: true };

const btn = "min-h-10 rounded-md border-2 border-ink px-3 font-display font-bold hover:bg-ink hover:text-plaster disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink";
const field = "mt-1 block min-h-11 w-full rounded-md border-2 border-ink bg-white px-3";

type Drag = {
  kind: "room" | "item" | "resize";
  id: string;
  sx: number; sy: number;
  base: Plan;
  carried: string[];
  pushed: boolean;
};

function loadInitial(): { plan: Plan; opts: GenOptions } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s?.plan?.rooms && s?.plan?.items && s?.opts) return s;
    }
  } catch {}
  return { plan: generatePlan(DEFAULTS).plan, opts: DEFAULTS };
}

function mirror(plan: Plan): Plan {
  const W = plan.w;
  return {
    ...plan,
    rooms: plan.rooms.map((r) => ({ ...r, x: W - r.x - r.w })),
    items: plan.items.map((it) => ({
      ...it,
      x: W - it.x,
      rot: (it.sym === "kitchen-counter-L" ? 90 - it.rot : -it.rot + 720) % 360,
    })),
  };
}

function download(name: string, href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

export function FloorPlanner() {
  const [init] = useState(loadInitial);
  const [plan, setPlan] = useState<Plan>(init.plan);
  const [opts, setOpts] = useState<GenOptions>(init.opts);
  const [past, setPast] = useState<Plan[]>([]);
  const [sel, setSel] = useState<Selection>(null);
  const [notes, setNotes] = useState<string[]>(() => generatePlan(init.opts).notes);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<Drag | null>(null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan, opts })); } catch {}
  }, [plan, opts]);

  const record = (prev: Plan) => setPast((p) => [...p.slice(-30), prev]);
  const edit = (fn: (p: Plan) => Plan) => { record(plan); setPlan(fn(plan)); };

  function generate(o: GenOptions) {
    const r = generatePlan(o);
    record(plan);
    setPlan(r.plan);
    setNotes(r.notes);
    setSel(null);
  }

  function undo() {
    const prev = past[past.length - 1];
    if (!prev) return;
    setPast(past.slice(0, -1));
    setPlan(prev);
    setSel(null);
  }

  function toPoint(e: React.PointerEvent) {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM()!.inverse());
  }

  function onPointerDown(e: React.PointerEvent<HTMLElement>) {
    const target = e.target as Element;
    const handle = target.closest("[data-handle]");
    const hit = target.closest("[data-sel]");
    const p = toPoint(e);
    if (handle) {
      drag.current = { kind: "resize", id: handle.getAttribute("data-handle")!, sx: p.x, sy: p.y, base: plan, carried: [], pushed: false };
    } else if (hit) {
      const kind = hit.getAttribute("data-sel") as "room" | "item";
      const id = hit.getAttribute("data-id")!;
      setSel({ kind, id });
      let carried: string[] = [];
      if (kind === "room") {
        const r = plan.rooms.find((x) => x.id === id)!;
        carried = plan.items.filter((it) => it.x >= r.x - 0.3 && it.x <= r.x + r.w + 0.3 && it.y >= r.y - 0.3 && it.y <= r.y + r.h + 0.3).map((it) => it.id);
      }
      drag.current = { kind, id, sx: p.x, sy: p.y, base: plan, carried, pushed: false };
    } else {
      setSel(null);
      return;
    }
    svgRef.current!.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const d = drag.current;
    if (!d) return;
    const p = toPoint(e);
    const dx = p.x - d.sx, dy = p.y - d.sy;
    if (!d.pushed) {
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) return;
      d.pushed = true;
      record(d.base);
    }
    const snap = (n: number, s: number) => Math.round(n / s) * s;
    if (d.kind === "item") {
      setPlan({
        ...d.base,
        items: d.base.items.map((it) => (it.id === d.id ? { ...it, x: snap(it.x + dx, 0.25), y: snap(it.y + dy, 0.25) } : it)),
      });
    } else if (d.kind === "room") {
      const mx = snap(dx, 0.5), my = snap(dy, 0.5);
      setPlan({
        ...d.base,
        rooms: d.base.rooms.map((r) => (r.id === d.id ? { ...r, x: r.x + mx, y: r.y + my } : r)),
        items: d.base.items.map((it) => (d.carried.includes(it.id) ? { ...it, x: it.x + mx, y: it.y + my } : it)),
      });
    } else {
      setPlan({
        ...d.base,
        rooms: d.base.rooms.map((r) => (r.id === d.id ? { ...r, w: Math.max(3, round05(r.w + dx)), h: Math.max(3, round05(r.h + dy)) } : r)),
      });
    }
  }

  function onPointerUp() { drag.current = null; }

  const room = sel?.kind === "room" ? plan.rooms.find((r) => r.id === sel.id) : undefined;
  const item = sel?.kind === "item" ? plan.items.find((i) => i.id === sel.id) : undefined;

  const patchRoom = (id: string, ch: Partial<Room>) => setPlan({ ...plan, rooms: plan.rooms.map((r) => (r.id === id ? { ...r, ...ch } : r)) });
  const patchItem = (id: string, ch: Partial<Item>) => setPlan({ ...plan, items: plan.items.map((i) => (i.id === id ? { ...i, ...ch } : i)) });

  function remove() {
    if (!sel) return;
    edit((p) => (sel.kind === "room"
      ? { ...p, rooms: p.rooms.filter((r) => r.id !== sel.id) }
      : { ...p, items: p.items.filter((i) => i.id !== sel.id) }));
    setSel(null);
  }

  function addItem(kind: Item["kind"], symKey?: string) {
    const c = room ?? plan.rooms[0];
    const x = c ? c.x + c.w / 2 : plan.w / 2;
    const y = c ? c.y + c.h / 2 : plan.d / 2;
    const it: Item = { id: uid("i"), kind, sym: symKey, x, y, rot: 0, len: kind === "window" ? 4 : kind === "door" ? 3 : kind === "opening" ? 4 : 0 };
    edit((p) => ({ ...p, items: [...p.items, it] }));
    setSel({ kind: "item", id: it.id });
  }

  function addRoom(type: RoomType) {
    const label = roomTypes.find((t) => t.value === type)!.label;
    const r: Room = { id: uid("r"), type, name: label, x: 0, y: 0, w: 10, h: 10 };
    edit((p) => ({ ...p, rooms: [...p.rooms, r] }));
    setSel({ kind: "room", id: r.id });
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA") return;
      if ((e.key === "Delete" || e.key === "Backspace") && sel) { e.preventDefault(); remove(); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function cleanSvg(): string {
    const clone = svgRef.current!.cloneNode(true) as SVGSVGElement;
    clone.querySelectorAll("[data-ui]").forEach((n) => n.remove());
    clone.removeAttribute("class");
    const vb = svgRef.current!.viewBox.baseVal;
    clone.setAttribute("width", String(vb.width * 30));
    clone.setAttribute("height", String(vb.height * 30));
    return new XMLSerializer().serializeToString(clone);
  }

  function exportSvg() {
    const url = URL.createObjectURL(new Blob([cleanSvg()], { type: "image/svg+xml" }));
    download("khilan-floor-plan.svg", url);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportPng() {
    const vb = svgRef.current!.viewBox.baseVal;
    const w = Math.round(vb.width * 30), h = Math.round(vb.height * 30);
    const url = URL.createObjectURL(new Blob([cleanSvg()], { type: "image/svg+xml" }));
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = w * 2; canvas.height = h * 2;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => { if (b) { const u = URL.createObjectURL(b); download("khilan-floor-plan.png", u); setTimeout(() => URL.revokeObjectURL(u), 1000); } });
    };
    img.src = url;
  }

  const summary = [
    "আসসালামু আলাইকুম, খিলান। আমি আপনাদের ওয়েবসাইটে একটি ফ্লোর প্ল্যান বানিয়েছি, এ নিয়ে আলাপ করতে চাই।",
    `মাপ: ${plan.w}′ × ${plan.d}′ (প্রায় ${Math.round(totalArea(plan))} sq ft)`,
    ...plan.rooms.filter((r) => r.type !== "corridor").map((r) => `${r.name}: ${r.w}′×${r.h}′`),
  ].join("\n");

  const setOpt = <K extends keyof GenOptions>(k: K, v: GenOptions[K]) => setOpts({ ...opts, [k]: v });

  return (
    <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
      {/* Generator */}
      <section className="space-y-4 lg:col-start-1">
        <h2 className="text-2xl font-bold">১. প্ল্যান তৈরি করুন</h2>
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="fp-w" label="প্রস্থ (ফুট)" value={opts.w} onChange={(n) => setOpt("w", Math.min(60, Math.max(16, n)))} />
          <NumberField id="fp-d" label="দৈর্ঘ্য (ফুট)" value={opts.d} onChange={(n) => setOpt("d", Math.min(80, Math.max(24, n)))} />
          <label className="block font-medium">শোবার ঘর
            <select className={field} value={opts.beds} onChange={(e) => setOpt("beds", Number(e.target.value))}>
              {[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <label className="block font-medium">বাথরুম
            <select className={field} value={opts.baths} onChange={(e) => setOpt("baths", Number(e.target.value))}>
              {[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
        </div>
        <label className="flex items-center gap-3 font-medium">
          <input type="checkbox" className="h-5 w-5 accent-brick" checked={opts.dining} onChange={(e) => setOpt("dining", e.target.checked)} />আলাদা খাবার ঘর
        </label>
        <label className="flex items-center gap-3 font-medium">
          <input type="checkbox" className="h-5 w-5 accent-brick" checked={opts.balcony} onChange={(e) => setOpt("balcony", e.target.checked)} />বারান্দা
        </label>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => generate(opts)} className="min-h-12 flex-1 rounded-md bg-brick px-5 font-display text-lg font-bold text-plaster hover:bg-brick-ink">প্ল্যান তৈরি করুন</button>
          <button onClick={() => edit(mirror)} className={btn}>ডান-বাম উল্টান</button>
        </div>
        <p className="text-sm text-ink/70">ঘরের মাপ ও আসবাব নিয়ম মেনে বসে। তৈরির পর ডান পাশে টেনে সাজাতে পারবেন।</p>
        {notes.length > 0 && (
          <ul className="space-y-1 border-l-4 border-sand pl-3 text-sm">
            {notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}
      </section>

      {/* Canvas */}
      <section className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button onClick={undo} disabled={past.length === 0} className={btn}>আগের অবস্থা</button>
          <button onClick={exportPng} className={btn}>PNG নামান</button>
          <button onClick={exportSvg} className={btn}>SVG নামান</button>
          <button onClick={() => window.print()} className={btn}>প্রিন্ট</button>
          <a href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-md bg-ink px-3 font-display font-bold text-plaster hover:bg-slate">WhatsApp-এ আলাপ</a>
        </div>
        <div onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          <PlanSvg plan={plan} selection={sel} svgRef={svgRef} />
        </div>
        <p className="mt-2 text-sm text-ink/70">ঘর বা আসবাবে ক্লিক করে টানুন। ঘরের নিচের ডান কোণার লাল বর্গ টেনে মাপ বদলান। Delete চাপলে মুছে যাবে।</p>
      </section>

      {/* Edit / add */}
      <section className="space-y-6 lg:col-start-1">
        <h2 className="text-2xl font-bold">২. সাজান</h2>

        {room && (
          <div className="space-y-3 rounded-md border-2 border-ink p-4">
            <p className="font-label text-xs uppercase text-brick-ink">নির্বাচিত ঘর</p>
            <label className="block font-medium">নাম
              <input className={field} value={room.name} onChange={(e) => patchRoom(room.id, { name: e.target.value })} />
            </label>
            <label className="block font-medium">ধরন
              <select className={field} value={room.type} onChange={(e) => patchRoom(room.id, { type: e.target.value as RoomType })}>
                {roomTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3" key={room.id}>
              <NumberField id="rm-w" label="প্রস্থ (ফুট)" value={room.w} step="0.5" onChange={(n) => patchRoom(room.id, { w: Math.max(3, n) })} />
              <NumberField id="rm-h" label="দৈর্ঘ্য (ফুট)" value={room.h} step="0.5" onChange={(n) => patchRoom(room.id, { h: Math.max(3, n) })} />
            </div>
            <button onClick={remove} className={btn}>ঘর মুছুন</button>
          </div>
        )}

        {item && (
          <div className="space-y-3 rounded-md border-2 border-ink p-4">
            <p className="font-label text-xs uppercase text-brick-ink">
              নির্বাচিত: {item.kind === "sym" ? symbols[item.sym!].label : item.kind === "door" ? "দরজা" : item.kind === "window" ? "জানালা" : "খোলা পথ"}
            </p>
            {item.kind !== "sym" && (
              <div key={item.id}>
                <NumberField id="it-len" label="প্রস্থ (ফুট)" value={item.len} step="0.5" onChange={(n) => patchItem(item.id, { len: Math.max(1, n) })} />
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <button onClick={() => edit((p) => ({ ...p, items: p.items.map((i) => (i.id === item.id ? { ...i, rot: (i.rot + 90) % 360 } : i)) }))} className={btn}>ঘুরান</button>
              <button onClick={remove} className={btn}>মুছুন</button>
            </div>
          </div>
        )}

        <div>
          <h3 className="font-bold">আসবাব ও ফিটিংস যোগ করুন</h3>
          <p className="text-sm text-ink/70">নির্বাচিত ঘরে বসবে, না থাকলে প্রথম ঘরে।</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.entries(symbols).map(([k, s]) => (
              <button key={k} onClick={() => addItem("sym", k)} className="min-h-9 rounded-md border border-ink px-2 text-sm hover:bg-ink hover:text-plaster">{s.label}</button>
            ))}
            <button onClick={() => addItem("door")} className="min-h-9 rounded-md border border-brick px-2 text-sm text-brick-ink hover:bg-brick hover:text-plaster">দরজা</button>
            <button onClick={() => addItem("window")} className="min-h-9 rounded-md border border-brick px-2 text-sm text-brick-ink hover:bg-brick hover:text-plaster">জানালা</button>
            <button onClick={() => addItem("opening")} className="min-h-9 rounded-md border border-brick px-2 text-sm text-brick-ink hover:bg-brick hover:text-plaster">খোলা পথ</button>
          </div>
        </div>

        <div>
          <h3 className="font-bold">নতুন ঘর যোগ করুন</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {roomTypes.map((t) => (
              <button key={t.value} onClick={() => addRoom(t.value)} className="min-h-9 rounded-md border border-ink px-2 text-sm hover:bg-ink hover:text-plaster">{t.label}</button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

