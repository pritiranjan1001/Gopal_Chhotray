import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RadioVideos } from "@/components/works/RadioVideos";
import { pageMetadata } from "@/lib/placeholder-metadata";

export const metadata = pageMetadata("Radio");

export default function RadioPage() {
  return (
    <div className="inner-page">
      <section className="inner-opening">
        <div className="site-wrap">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Life & Works", href: "/life" },
              { label: "Works", href: "/works" },
              { label: "Radio" },
            ]}
          />
          <div className="inner-hero">
            <h1>Radio</h1>
          </div>
        </div>
      </section>
      <RadioVideos />
    </div>
  );
}
