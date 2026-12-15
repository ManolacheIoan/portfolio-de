import { projectDetail } from "@/lib/routes";

const r = projectDetail("de");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
