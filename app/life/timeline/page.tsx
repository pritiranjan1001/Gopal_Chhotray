import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Timeline");

export default function TimelinePage() {
  return (
    <PlaceholderPage
      title="Timeline"
      placeholder="[Timeline to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Timeline" },
      ]}
    />
  );
}
