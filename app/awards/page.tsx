import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Awards & recognition");

export default function AwardsPage() {
  return (
    <PlaceholderPage
      title="Awards & recognition"
      placeholder="[Awards to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Archive", href: "/archive" },
        { label: "Awards & recognition" },
      ]}
    />
  );
}
