import { PaintCalculator } from "@/features/tools/PaintCalculator";
import { ToolPage, toolMetadata } from "@/features/tools/ToolLayout";
import { getLang, type LangParams } from "@/lib/i18n/params";

export async function generateMetadata(props: LangParams) {
  return toolMetadata(await getLang(props), "paint-calculator");
}

export default async function Page(props: LangParams) {
  return <ToolPage lang={await getLang(props)} slug="paint-calculator"><PaintCalculator /></ToolPage>;
}
