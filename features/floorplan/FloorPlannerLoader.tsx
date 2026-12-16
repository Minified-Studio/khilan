"use client";

import dynamic from "next/dynamic";
import { useI18n } from "@/lib/i18n/client";

function Loading() {
  return <p className="text-lg">{useI18n().dict.common.loading}</p>;
}

// Client-only: the planner restores the saved plan from localStorage on load.
const FloorPlanner = dynamic(() => import("./FloorPlanner").then((m) => m.FloorPlanner), {
  ssr: false,
  loading: Loading,
});

export function FloorPlannerLoader() {
  return <FloorPlanner />;
}
