import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Contribute & contact");

export default function ContributePage() {
  return (
    <PlaceholderPage
      title="Contribute & contact"
      placeholder={`[Contribution invitation and form to be supplied]. You can write to ${site.contactEmail}.`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Contribute & contact" },
      ]}
    />
  );
}
