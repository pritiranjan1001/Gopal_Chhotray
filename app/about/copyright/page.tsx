import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Copyright & usage");

export default function CopyrightPage() {
  return (
    <PlaceholderPage
      title="Copyright & usage"
      placeholder="[Copyright and usage note to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Copyright & usage" },
      ]}
    />
  );
}
