/** Tool registry: slug (path after the language prefix) and icon. Titles and descriptions live in the dictionaries. */
export type ToolSlug =
  | "estimator"
  | "floor-plan"
  | "land-converter"
  | "tile-calculator"
  | "paint-calculator"
  | "emi-calculator"
  | "contractor-checklist";

export const tools: { slug: ToolSlug; path: string; icon: string }[] = [
  { slug: "estimator", path: "/estimator", icon: "/icons/cost-calculator.svg" },
  { slug: "floor-plan", path: "/tools/floor-plan", icon: "/icons/plan-blueprint-roll.svg" },
  { slug: "land-converter", path: "/tools/land-converter", icon: "/icons/plan-floorplan.svg" },
  { slug: "tile-calculator", path: "/tools/tile-calculator", icon: "/icons/finish-tiles.svg" },
  { slug: "paint-calculator", path: "/tools/paint-calculator", icon: "/icons/tool-paint-roller.svg" },
  { slug: "emi-calculator", path: "/tools/emi-calculator", icon: "/icons/cost-coin-taka.svg" },
  { slug: "contractor-checklist", path: "/tools/contractor-checklist", icon: "/icons/cost-checklist.svg" },
];
