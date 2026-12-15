import { legal } from "@/lib/routes";

const r = legal("ro", "imprint");
export const metadata = r.metadata;
export default r.Page;
