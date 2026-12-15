import { home } from "@/lib/routes";

const r = home("de");
export const metadata = r.metadata;
export default r.Page;
