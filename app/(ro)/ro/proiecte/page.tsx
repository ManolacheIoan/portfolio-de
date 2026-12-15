import { projectsIndex } from "@/lib/routes";

const r = projectsIndex("ro");
export const metadata = r.metadata;
export default r.Page;
