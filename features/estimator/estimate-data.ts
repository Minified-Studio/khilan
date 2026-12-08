export type ProjectType = "construction" | "renovation" | "interior";

export type EstimateItem = {
  id: string;
  name: string;
  unit: string;
  quantityPerSqFt: number;
  unitPrice: number;
  selected: boolean;
};

export const projectTypes: { id: ProjectType; label: string }[] = [
  { id: "construction", label: "বাড়ি নির্মাণ" },
  { id: "renovation", label: "রিনোভেশন" },
  { id: "interior", label: "ইন্টেরিয়র" },
];

export const defaultItems: Record<ProjectType, EstimateItem[]> = {
  construction: [
    { id: "rod", name: "রড", unit: "কেজি", quantityPerSqFt: 4, unitPrice: 95, selected: true },
    { id: "cement", name: "সিমেন্ট", unit: "ব্যাগ", quantityPerSqFt: 0.4, unitPrice: 550, selected: true },
    { id: "sand", name: "বালু", unit: "ঘনফুট", quantityPerSqFt: 0.04, unitPrice: 55, selected: true },
    { id: "brick", name: "ইট", unit: "টি", quantityPerSqFt: 8, unitPrice: 14, selected: true },
    { id: "aggregate", name: "পাথর / খোয়া", unit: "ঘনফুট", quantityPerSqFt: 0.045, unitPrice: 85, selected: true },
    { id: "electrical", name: "ইলেকট্রিক্যাল সামগ্রী", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 180, selected: true },
    { id: "plumbing", name: "প্লাম্বিং সামগ্রী", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 140, selected: true },
  ],
  renovation: [
    { id: "tiles", name: "ফ্লোর / ওয়াল টাইলস", unit: "বর্গফুট", quantityPerSqFt: 1.1, unitPrice: 110, selected: true },
    { id: "paint", name: "রং", unit: "লিটার", quantityPerSqFt: 0.08, unitPrice: 350, selected: true },
    { id: "cement", name: "সিমেন্ট", unit: "ব্যাগ", quantityPerSqFt: 0.08, unitPrice: 550, selected: true },
    { id: "sand", name: "বালু", unit: "ঘনফুট", quantityPerSqFt: 0.012, unitPrice: 55, selected: true },
    { id: "electrical", name: "ইলেকট্রিক্যাল আপগ্রেড", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 120, selected: false },
    { id: "plumbing", name: "প্লাম্বিং আপগ্রেড", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 150, selected: false },
    { id: "demolition", name: "ভাঙা ও বর্জ্য অপসারণ", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 80, selected: false },
  ],
  interior: [
    { id: "board", name: "বোর্ড / পার্টিশন", unit: "বর্গফুট", quantityPerSqFt: 1.1, unitPrice: 160, selected: true },
    { id: "laminate", name: "ল্যামিনেট / ফিনিশ", unit: "বর্গফুট", quantityPerSqFt: 1.1, unitPrice: 140, selected: true },
    { id: "paint", name: "রং", unit: "লিটার", quantityPerSqFt: 0.08, unitPrice: 350, selected: true },
    { id: "lighting", name: "লাইটিং সামগ্রী", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 90, selected: true },
    { id: "furniture", name: "কাস্টম ফার্নিচার", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 300, selected: false },
    { id: "electrical", name: "ইলেকট্রিক্যাল কাজ", unit: "বর্গফুট", quantityPerSqFt: 1, unitPrice: 80, selected: false },
  ],
};

export const defaultLaborRates: Record<ProjectType, number> = {
  construction: 450,
  renovation: 250,
  interior: 300,
};
