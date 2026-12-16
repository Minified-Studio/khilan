export type ProjectType = "construction" | "renovation" | "interior";
export type UnitKey = "kg" | "bag" | "cft" | "pcs" | "sqft" | "litre" | "unit";

/**
 * `name` and `unit` are only set once the user edits them (or adds their own line).
 * Until then the label is looked up in the active language from the dictionary, using `id` and `unitKey`.
 */
export type EstimateItem = {
  id: string;
  name?: string;
  unit?: string;
  unitKey: UnitKey;
  quantityPerSqFt: number;
  unitPrice: number;
  selected: boolean;
};

export const projectTypeIds: ProjectType[] = ["construction", "renovation", "interior"];

export const defaultItems: Record<ProjectType, EstimateItem[]> = {
  construction: [
    { id: "rod", unitKey: "kg", quantityPerSqFt: 4, unitPrice: 95, selected: true },
    { id: "cement", unitKey: "bag", quantityPerSqFt: 0.4, unitPrice: 550, selected: true },
    { id: "sand", unitKey: "cft", quantityPerSqFt: 0.04, unitPrice: 55, selected: true },
    { id: "brick", unitKey: "pcs", quantityPerSqFt: 8, unitPrice: 14, selected: true },
    { id: "aggregate", unitKey: "cft", quantityPerSqFt: 0.045, unitPrice: 85, selected: true },
    { id: "electrical", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 180, selected: true },
    { id: "plumbing", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 140, selected: true },
  ],
  renovation: [
    { id: "tiles", unitKey: "sqft", quantityPerSqFt: 1.1, unitPrice: 110, selected: true },
    { id: "paint", unitKey: "litre", quantityPerSqFt: 0.08, unitPrice: 350, selected: true },
    { id: "cement", unitKey: "bag", quantityPerSqFt: 0.08, unitPrice: 550, selected: true },
    { id: "sand", unitKey: "cft", quantityPerSqFt: 0.012, unitPrice: 55, selected: true },
    { id: "electrical", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 120, selected: false },
    { id: "plumbing", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 150, selected: false },
    { id: "demolition", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 80, selected: false },
  ],
  interior: [
    { id: "board", unitKey: "sqft", quantityPerSqFt: 1.1, unitPrice: 160, selected: true },
    { id: "laminate", unitKey: "sqft", quantityPerSqFt: 1.1, unitPrice: 140, selected: true },
    { id: "paint", unitKey: "litre", quantityPerSqFt: 0.08, unitPrice: 350, selected: true },
    { id: "lighting", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 90, selected: true },
    { id: "furniture", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 300, selected: false },
    { id: "electrical", unitKey: "sqft", quantityPerSqFt: 1, unitPrice: 80, selected: false },
  ],
};

export const defaultLaborRates: Record<ProjectType, number> = {
  construction: 450,
  renovation: 250,
  interior: 300,
};
