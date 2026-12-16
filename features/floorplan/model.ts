import { symbols } from "./symbols";

export type RoomType = "living" | "dining" | "bedroom" | "kitchen" | "bath" | "balcony" | "corridor" | "other";
export type RoomKey = "balcony" | "living" | "livingdining" | "dining" | "kitchen" | "corridor" | "master" | "bedroom" | "bath" | "attached";
/** Generated rooms carry a `key` so their label follows the active language; `name` is only set when the user renames a room. */
export type Room = { id: string; type: RoomType; key?: RoomKey; n?: number; name?: string; x: number; y: number; w: number; h: number };
export type NoteCode = "noAttached" | "noDining" | "narrowKitchen" | "smallBedroom" | "thinKitchen" | "smallBath" | "smallLiving";
export type Note = { code: NoteCode; roomId?: string };
export type ItemKind = "sym" | "door" | "window" | "opening";
/** x,y is the item centre in feet. Doors/windows/openings are `len` feet wide; rot is 0/90/180/270. */
export type Item = { id: string; kind: ItemKind; sym?: string; x: number; y: number; rot: number; len: number };
export type Plan = { w: number; d: number; rooms: Room[]; items: Item[] };

export type GenOptions = { w: number; d: number; beds: number; baths: number; dining: boolean; balcony: boolean };

export const CM_PER_FT = 30.48;
export const WALL = 0.5;
export const roomTypeIds: RoomType[] = ["bedroom", "living", "dining", "kitchen", "bath", "balcony", "corridor", "other"];

let counter = 0;
export const uid = (p: string) => `${p}${Date.now().toString(36)}${(counter++).toString(36)}`;
export const round05 = (n: number) => Math.round(n * 2) / 2;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function symSize(sym: string) {
  const s = symbols[sym];
  return { w: s.w / CM_PER_FT, h: s.h / CM_PER_FT };
}

/**
 * Rule-based layout (no AI): public zone (balcony, living, dining, kitchen) on the left,
 * a corridor, then a stack of bedrooms and baths on the right. Furniture is placed by fixed rules.
 */
export function generatePlan(o: GenOptions): { plan: Plan; notes: Note[] } {
  const { w: W, d: D } = o;
  const notes: Note[] = [];
  const rooms: Room[] = [];
  const items: Item[] = [];
  const room = (type: RoomType, key: RoomKey, x: number, y: number, w: number, h: number, n?: number) => {
    const r: Room = { id: uid("r"), type, key, n, x, y, w, h };
    rooms.push(r);
    return r;
  };
  const sym = (s: string, x: number, y: number, rot = 0) => items.push({ id: uid("i"), kind: "sym", sym: s, x, y, rot, len: 0 });
  const opening = (kind: "door" | "window" | "opening", x: number, y: number, rot: number, len: number) =>
    items.push({ id: uid("i"), kind, x, y, rot, len });

  // ---- public zone (left) ----
  const cw = 3.5;
  const pw = round05(clamp(W * 0.44, 10, 22));
  const rw = W - pw - cw;
  const bh = o.balcony ? 5 : 0;
  const rd = D - bh;
  const kd = round05(clamp(rd * 0.27, 8.5, 11));
  let useDining = o.dining;
  let dd = useDining ? round05(clamp(rd * 0.24, 9, 12)) : 0;
  if (useDining && rd - kd - dd < 9) {
    useDining = false;
    dd = 0;
    notes.push({ code: "noDining" });
  }
  let kdEff = kd;
  if (rd - kdEff - dd < 8) {
    kdEff = Math.max(5, rd - dd - 8);
    notes.push({ code: "narrowKitchen" });
  }
  const ld = rd - kdEff - dd;

  if (o.balcony) room("balcony", "balcony", 0, 0, pw, bh);
  const living = room("living", useDining ? "living" : "livingdining", 0, bh, pw, ld);
  const dining = useDining ? room("dining", "dining", 0, bh + ld, pw, dd) : null;
  const kitchen = room("kitchen", "kitchen", 0, bh + ld + dd, pw, kdEff);
  room("corridor", "corridor", pw, 0, cw, D);

  // Living furniture: TV on left wall, sofa facing it from the right wall.
  const lcy = living.y + 1.5 + 3.3;
  sym("tv-unit", living.x + 1.1, living.y + ld / 2 - 1, 90);
  sym("sofa-3-seat", living.x + pw - 2.0, lcy + 1, 90);
  sym("coffee-table", living.x + pw / 2 + 0.3, lcy + 1, 90);
  if (o.balcony) opening("opening", pw / 2, bh, 0, 6);
  else opening("window", pw / 2, 0, 0, 4);
  opening("opening", pw, living.y + ld - 2.5, 90, 3); // living -> corridor

  const entry = dining ?? living;
  opening("door", 0, entry.y + entry.h - 2.5, -90, 3); // main entrance, swings in
  if (dining) {
    const big = dd >= 9.5;
    if (big) sym("dining-table-6", dining.x + pw / 2, dining.y + dd / 2, 90);
    else sym("dining-table-round-4", dining.x + pw / 2, dining.y + dd / 2, 0);
    opening("opening", pw / 2 + 1, dining.y, 0, 4); // living <-> dining
    opening("window", 0, dining.y + 3, 90, 3);
  } else {
    sym("dining-table-round-4", living.x + pw / 2 - 0.5, living.y + ld - 3.6, 0);
  }

  // Kitchen: L counter bottom-left, fridge top-left, opening toward dining/living.
  const ks = symSize("kitchen-counter-L").w;
  sym("kitchen-counter-L", kitchen.x + 0.3 + ks / 2, kitchen.y + kdEff - 0.3 - ks / 2, 270);
  sym("fridge", kitchen.x + 1.5, kitchen.y + 1.5, 0);
  opening("opening", pw - 2.2, kitchen.y, 0, 3);
  opening("window", 0, kitchen.y + kdEff / 2, 90, 3);

  // ---- private zone (right) ----
  const beds = clamp(o.beds, 1, 4);
  const baths = clamp(o.baths, 1, 5);
  const bx = pw + cw;
  const attachedWanted = Math.min(baths - 1, beds);
  const bathD = 6.5;
  const weights: number[] = [];
  const rows: { kind: "bed" | "bath"; i: number; attached: boolean }[] = [];
  let attached = 0;
  const baseTotal = 1.25 + 0.6 + (beds - 1);
  for (let i = 0; i < beds; i++) {
    const can = attached < attachedWanted && (D * (i === 0 ? 1.25 : 1)) / baseTotal - bathD >= 9.5;
    if (can) attached++;
    rows.push({ kind: "bed", i, attached: can });
    weights.push((i === 0 ? 1.25 : 1) + (can ? 0.45 : 0));
    if (i === 0) { rows.push({ kind: "bath", i: 0, attached: false }); weights.push(0.6); }
  }
  if (attached < attachedWanted) notes.push({ code: "noAttached" });
  const total = weights.reduce((a, b) => a + b, 0);
  let y = 0;
  rows.forEach((row, idx) => {
    const last = idx === rows.length - 1;
    const h = last ? D - y : round05((D * weights[idx]) / total);
    if (row.kind === "bath") {
      const b = room("bath", "bath", bx, y, rw, h);
      furnishBath(b, items);
      opening("door", bx, y + h / 2, -90, 2.5);
      opening("window", W, y + h / 2, 90, 2.5);
    } else {
      const bedH = row.attached ? h - bathD : h;
      const b = room("bedroom", row.i === 0 ? "master" : "bedroom", bx, y, rw, bedH, row.i + 1);
      furnishBedroom(b, row.i === 0, items);
      opening("door", bx, y + bedH - 2.5, -90, 3);
      opening("window", W, y + bedH * 0.6, 90, 4);
      if (row.attached) {
        const bt = room("bath", "attached", bx, y + bedH, rw, bathD);
        furnishBath(bt, items);
        opening("door", bx + 2.2, y + bedH, 0, 2.5);
        opening("window", W, y + bedH + bathD / 2, 90, 2.5);
      }
    }
    y += h;
  });

  const plan: Plan = { w: W, d: D, rooms, items };
  return { plan, notes };
}

function furnishBedroom(r: Room, master: boolean, items: Item[]) {
  const add = (s: string, x: number, y: number, rot: number) => items.push({ id: uid("i"), kind: "sym", sym: s, x, y, rot, len: 0 });
  const bed = symSize(master ? "bed-double" : "bed-single");
  add(master ? "bed-double" : "bed-single", r.x + r.w - bed.w / 2 - 1.5, r.y + WALL + bed.h / 2 + 0.2, 0);
  const wd = symSize("wardrobe");
  add("wardrobe", r.x + WALL + wd.h / 2 + 0.1, r.y + WALL + wd.w / 2 + 0.3, 90);
}

function furnishBath(r: Room, items: Item[]) {
  const add = (s: string, x: number, y: number, rot: number) => items.push({ id: uid("i"), kind: "sym", sym: s, x, y, rot, len: 0 });
  const t = symSize("toilet-wc"), b = symSize("wash-basin"), s = symSize("shower-tray");
  add("toilet-wc", r.x + 5, r.y + WALL + t.h / 2 + 0.1, 0);
  add("wash-basin", r.x + 7.6, r.y + WALL + b.h / 2 + 0.1, 0);
  add("shower-tray", r.x + r.w - s.w / 2 - 0.4, r.y + r.h - s.h / 2 - 0.4, 0);
}

/** Honest sanity checks on room sizes. Thresholds are rules of thumb, not building-code limits. */
export function checkPlan(plan: Plan): Note[] {
  const out: Note[] = [];
  const min = (r: Room) => Math.min(r.w, r.h);
  const area = (r: Room) => r.w * r.h;
  for (const r of plan.rooms) {
    if (r.type === "bedroom" && (area(r) < 90 || min(r) < 9)) out.push({ code: "smallBedroom", roomId: r.id });
    if (r.type === "kitchen" && min(r) < 7) out.push({ code: "thinKitchen", roomId: r.id });
    if (r.type === "bath" && area(r) < 25) out.push({ code: "smallBath", roomId: r.id });
    if (r.type === "living" && area(r) < 110) out.push({ code: "smallLiving", roomId: r.id });
  }
  return out;
}

export const totalArea = (plan: Plan) => plan.w * plan.d;
