import Document from "@/components/Document";
import { pageMetadata, pageViewport } from "@/lib/metadata";

export const metadata = pageMetadata("en");
export const viewport = pageViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
