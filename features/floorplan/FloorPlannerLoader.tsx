"use client";

import dynamic from "next/dynamic";

// Client-only: the planner restores the saved plan from localStorage on load.
const FloorPlanner = dynamic(() => import("./FloorPlanner").then((m) => m.FloorPlanner), {
  ssr: false,
  loading: () => <p className="text-lg">লোড হচ্ছে…</p>,
});

export function FloorPlannerLoader() {
  return <FloorPlanner />;
}
