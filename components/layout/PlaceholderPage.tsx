import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";

type PlaceholderPageProps = {
  title: string;
  placeholder: string;
  crumbs: Crumb[];
  margin?: string;
};

export function PlaceholderPage({
  title,
  placeholder,
  crumbs,
  margin,
}: PlaceholderPageProps) {
  return (
    <div className="inner-page">
      <section className="inner-opening">
        <div className="site-wrap">
          <Breadcrumbs items={crumbs} />
          <div className="inner-hero">
            {margin ? <p className="margin-note m-0">{margin}</p> : null}
            <h1>{title}</h1>
          </div>
        </div>
      </section>
      <div className="site-wrap page-main">
        <p className="placeholder">{placeholder}</p>
      </div>
    </div>
  );
}
