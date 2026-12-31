import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Family tree");

export default function FamilyTreePage() {
  return (
    <PlaceholderPage
      title="Family tree"
      placeholder="[Family tree to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Family tree" },
      ]}
    />
  );
}
