import { projectsIndex } from "@/lib/routes";

const r = projectsIndex("en");
export const metadata = r.metadata;
export default r.Page;
