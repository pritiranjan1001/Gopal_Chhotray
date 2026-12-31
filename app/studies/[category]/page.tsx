import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { categoryLabel, studyCategories } from "@/config/nav";
import { pageMetadata } from "@/lib/placeholder-metadata";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return studyCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const label = categoryLabel(studyCategories, category);
  return pageMetadata(label ?? "Studies");
}

export default async function StudyCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const label = categoryLabel(studyCategories, category);

  if (!label) {
    notFound();
  }

  return (
    <PlaceholderPage
      title={label}
      placeholder="[Studies in this category to be supplied]"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Life & Works", href: "/life" },
        { label: "Works on Gopal Chhotray", href: "/studies" },
        { label },
      ]}
    />
  );
}
