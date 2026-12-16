import { FloorPlannerLoader } from "@/features/floorplan/FloorPlannerLoader";
import { ToolPage, toolMetadata } from "@/features/tools/ToolLayout";
import { getLang, type LangParams } from "@/lib/i18n/params";

export async function generateMetadata(props: LangParams) {
  return toolMetadata(await getLang(props), "floor-plan");
}

export default async function Page(props: LangParams) {
  return <ToolPage lang={await getLang(props)} slug="floor-plan"><FloorPlannerLoader /></ToolPage>;
}
