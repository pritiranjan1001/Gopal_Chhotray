import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Contributors & acknowledgements");

export default function ContributorsPage() {
  return (
    <PlaceholderPage
      title="Contributors & acknowledgements"
      placeholder="[Contributors and acknowledgements to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Contributors & acknowledgements" },
      ]}
    />
  );
}
