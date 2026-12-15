import { home } from "@/lib/routes";

const r = home("en");
export const metadata = r.metadata;
export default r.Page;
