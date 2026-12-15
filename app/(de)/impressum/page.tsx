import { legal } from "@/lib/routes";

const r = legal("de", "imprint");
export const metadata = r.metadata;
export default r.Page;
