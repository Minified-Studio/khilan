import type { Dict } from "@/lib/i18n/dictionaries/bn";
import { fmt } from "@/lib/i18n/format";
import type { Note, Plan, Room } from "./model";

export type FloorplanDict = Dict["floorplan"];

/** A room's display name: the user's own name if they typed one, otherwise the label for its key/type in the active language. */
export function roomName(r: Room, f: FloorplanDict): string {
  if (r.name) return r.name;
  if (r.key) return fmt(f.roomNames[r.key], { n: r.n ?? "" });
  return f.roomTypes[r.type];
}

export function noteText(n: Note, plan: Plan, f: FloorplanDict): string {
  const r = plan.rooms.find((x) => x.id === n.roomId);
  return fmt(f.notes[n.code], { name: r ? roomName(r, f) : "", w: r?.w ?? "", h: r?.h ?? "" });
}
