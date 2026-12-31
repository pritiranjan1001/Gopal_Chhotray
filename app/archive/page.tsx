import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Archive");

export default function ArchivePage() {
  return (
    <PlaceholderPage
      title="Archive"
      placeholder="[Archive material to be supplied]"
      crumbs={[{ label: "Home", href: "/" }, { label: "Archive" }]}
    />
  );
}
