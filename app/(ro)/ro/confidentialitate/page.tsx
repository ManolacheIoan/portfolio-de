import { legal } from "@/lib/routes";

const r = legal("ro", "privacy");
export const metadata = r.metadata;
export default r.Page;
