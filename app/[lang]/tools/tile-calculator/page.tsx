import { TileCalculator } from "@/features/tools/TileCalculator";
import { ToolPage, toolMetadata } from "@/features/tools/ToolLayout";
import { getLang, type LangParams } from "@/lib/i18n/params";

export async function generateMetadata(props: LangParams) {
  return toolMetadata(await getLang(props), "tile-calculator");
}

export default async function Page(props: LangParams) {
  return <ToolPage lang={await getLang(props)} slug="tile-calculator"><TileCalculator /></ToolPage>;
}
