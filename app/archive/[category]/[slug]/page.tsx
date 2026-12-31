import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { archiveCategories, categoryLabel } from "@/config/nav";
import { pageMetadata } from "@/lib/placeholder-metadata";

type PageProps = {
  params: Promise<{ category: string; slug: string }>;
};

const listingCategories = archiveCategories.filter(
  (category) => category.slug !== "awards",
);

export function generateStaticParams() {
  return [{ category: "photographs", slug: "sample-item" }];
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return pageMetadata(
    slug === "sample-item" ? "Sample archive item" : "Archive item",
  );
}

async function ArchiveItemContent({ params }: PageProps) {
  const { category, slug } = await params;
  const label = categoryLabel(listingCategories, category);

  if (!label) {
    notFound();
  }

  const title =
    slug === "sample-item" ? "Sample archive item" : "[Archive item to be supplied]";

  return (
    <PlaceholderPage
      title={title}
      placeholder="[Caption, source and credit to be supplied]"
      margin={label}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Archive", href: "/archive" },
        { label, href: `/archive/${category}` },
        { label: title },
      ]}
    />
  );
}

export default function ArchiveItemPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <PlaceholderPage
          title="Archive item"
          placeholder="[Caption, source and credit to be supplied]"
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Archive", href: "/archive" },
            { label: "Archive item" },
          ]}
        />
      }
    >
      <ArchiveItemContent params={params} />
    </Suspense>
  );
}
