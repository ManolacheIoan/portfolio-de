import { projectsIndex } from "@/lib/routes";

const r = projectsIndex("de");
export const metadata = r.metadata;
export default r.Page;
