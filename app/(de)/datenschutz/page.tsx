import { legal } from "@/lib/routes";

const r = legal("de", "privacy");
export const metadata = r.metadata;
export default r.Page;
