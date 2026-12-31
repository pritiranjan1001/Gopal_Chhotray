import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { categoryLabel, workCategories } from "@/config/nav";
import { pageMetadata } from "@/lib/placeholder-metadata";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return workCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const label = categoryLabel(workCategories, category);
  return pageMetadata(label ?? "Works");
}

export default async function WorkCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const label = categoryLabel(workCategories, category);

  if (!label) {
    notFound();
  }

  return (
    <PlaceholderPage
      title={label}
      placeholder="[Works in this category to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Works", href: "/works" },
        { label },
      ]}
    />
  );
}
