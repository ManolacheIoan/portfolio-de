import { legal } from "@/lib/routes";

const r = legal("en", "privacy");
export const metadata = r.metadata;
export default r.Page;
