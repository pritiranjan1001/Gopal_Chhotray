import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { categoryLabel, workCategories } from "@/config/nav";
import { pageMetadata } from "@/lib/placeholder-metadata";

type PageProps = {
  params: Promise<{ category: string; slug: string }>;
};

export function generateStaticParams() {
  return [{ category: "theatre", slug: "sample-work" }];
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return pageMetadata(slug === "sample-work" ? "Sample work title" : "Work");
}

async function WorkPageContent({ params }: PageProps) {
  const { category, slug } = await params;
  const label = categoryLabel(workCategories, category);

  if (!label) {
    notFound();
  }

  const title = slug === "sample-work" ? "Sample work title" : "[Work title to be supplied]";

  return (
    <PlaceholderPage
      title={title}
      placeholder="[Work note, credits and links to be supplied]"
      margin={label}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Works", href: "/works" },
        { label, href: `/works/${category}` },
        { label: title },
      ]}
    />
  );
}

export default function WorkPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <PlaceholderPage
          title="Work"
          placeholder="[Work note, credits and links to be supplied]"
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Life & Works", href: "/life" },
            { label: "Works", href: "/works" },
            { label: "Work" },
          ]}
        />
      }
    >
      <WorkPageContent params={params} />
    </Suspense>
  );
}
