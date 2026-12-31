import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Works on Gopal Chhotray");

export default function StudiesPage() {
  return (
    <PlaceholderPage
      title="Works on Gopal Chhotray"
      placeholder="[Studies to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Works on Gopal Chhotray" },
      ]}
    />
  );
}
