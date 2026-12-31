import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Brief biography");

export default function BiographyPage() {
  return (
    <PlaceholderPage
      title="Brief biography"
      placeholder="[Biography to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Brief biography" },
      ]}
    />
  );
}
