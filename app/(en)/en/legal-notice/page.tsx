import { legal } from "@/lib/routes";

const r = legal("en", "imprint");
export const metadata = r.metadata;
export default r.Page;
