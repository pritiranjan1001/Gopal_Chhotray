import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Works");

export default function WorksPage() {
  return (
    <PlaceholderPage
      title="Works by Gopal Chhotray"
      placeholder="[Works catalogue to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Works" },
      ]}
    />
  );
}
