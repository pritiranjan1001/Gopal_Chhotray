import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { archiveCategories, categoryLabel } from "@/config/nav";
import { pageMetadata } from "@/lib/placeholder-metadata";

type PageProps = {
  params: Promise<{ category: string }>;
};

const listingCategories = archiveCategories.filter(
  (category) => category.slug !== "awards",
);

export function generateStaticParams() {
  return listingCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const label = categoryLabel(listingCategories, category);
  return pageMetadata(label ?? "Archive");
}

export default async function ArchiveCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const label = categoryLabel(listingCategories, category);

  if (!label) {
    notFound();
  }

  return (
    <PlaceholderPage
      title={label}
      placeholder="[Archive items in this category to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Archive", href: "/archive" },
        { label },
      ]}
    />
  );
}
