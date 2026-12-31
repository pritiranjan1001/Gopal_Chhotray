import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("The team");

export default function TeamPage() {
  return (
    <PlaceholderPage
      title="The team"
      placeholder="[Team introductions to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "The team" },
      ]}
    />
  );
}
