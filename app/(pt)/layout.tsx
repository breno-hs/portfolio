import Document from "@/components/Document";
import { pageMetadata, pageViewport } from "@/lib/metadata";

export const metadata = pageMetadata("pt");
export const viewport = pageViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="pt">{children}</Document>;
}
