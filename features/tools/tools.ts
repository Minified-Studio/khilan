export type Tool = { slug: string; title: string; desc: string; icon: string };

export const tools: Tool[] = [
  { slug: "estimator", title: "বাড়ি ও রিনোভেশনের খরচের হিসাব", desc: "নিজের মাপ ও দর বসিয়ে প্রাথমিক বাজেট দেখুন।", icon: "/icons/cost-calculator.svg" },
  { slug: "tools/floor-plan", title: "ফ্লোর প্ল্যান স্কেচ টুল", desc: "মাপ দিলেই প্ল্যান তৈরি, তারপর টেনে সাজান ও নামান।", icon: "/icons/plan-blueprint-roll.svg" },
  { slug: "tools/land-converter", title: "জমির মাপ রূপান্তর", desc: "কাঠা, শতাংশ, বিঘা, একর, বর্গফুট ও বর্গমিটার এক জায়গায়।", icon: "/icons/plan-floorplan.svg" },
  { slug: "tools/tile-calculator", title: "টাইলস ক্যালকুলেটর", desc: "ঘরের মাপ থেকে কয়টি টাইলস লাগবে, অপচয়সহ।", icon: "/icons/finish-tiles.svg" },
  { slug: "tools/paint-calculator", title: "রঙের পরিমাণ ক্যালকুলেটর", desc: "দেয়ালের মাপ থেকে কত লিটার রঙ লাগবে।", icon: "/icons/tool-paint-roller.svg" },
  { slug: "tools/emi-calculator", title: "হোম লোন কিস্তি (EMI)", desc: "লোনের পরিমাণ, সুদ ও মেয়াদ থেকে মাসিক কিস্তি।", icon: "/icons/cost-coin-taka.svg" },
  { slug: "tools/contractor-checklist", title: "ঠিকাদার নেওয়ার আগের চেকলিস্ট", desc: "চুক্তির আগে যা যা জেনে নেওয়া দরকার, প্রিন্ট করা যায়।", icon: "/icons/cost-checklist.svg" },
];
