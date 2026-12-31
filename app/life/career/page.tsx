import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Career journey");

export default function CareerPage() {
  return (
    <PlaceholderPage
      title="Career journey"
      placeholder="[Career journey to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Career journey" },
      ]}
    />
  );
}
