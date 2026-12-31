import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("About the archive");

export default function AboutPage() {
  return (
    <PlaceholderPage
      title="About the archive"
      placeholder="[About the archive to be supplied]"
      crumbs={[{ label: "Home", href: "/" }, { label: "About the archive" }]}
    />
  );
}
