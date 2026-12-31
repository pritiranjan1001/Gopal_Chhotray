import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  archiveCategories,
  studyCategories,
  workCategories,
} from "@/config/nav";

export const metadata: Metadata = {
  title: "Sitemap",
};

type SitemapGroup = {
  title: string;
  href: string;
  items: { label: string; href: string }[];
};

const groups: SitemapGroup[] = [
  {
    title: "Home",
    href: "/",
    items: [{ label: "Landing page", href: "/" }],
  },
  {
    title: "Life",
    href: "/life",
    items: [
      { label: "Brief biography", href: "/life" },
      { label: "Timeline", href: "/life/timeline" },
      { label: "Family tree", href: "/life/family-tree" },
      { label: "Career journey", href: "/life/career" },
    ],
  },
  {
    title: "Works by Gopal Chhotray",
    href: "/works",
    items: [
      { label: "Complete catalogue", href: "/works" },
      ...workCategories.map((category) => ({
        label: category.label,
        href: `/works/${category.slug}`,
      })),
      { label: "Work page", href: "/works/theatre/sample-work" },
    ],
  },
  {
    title: "Works on Gopal Chhotray",
    href: "/studies",
    items: [
      { label: "All studies", href: "/studies" },
      ...studyCategories.map((category) => ({
        label: category.label,
        href: `/studies/${category.slug}`,
      })),
    ],
  },
  {
    title: "Archive",
    href: "/archive",
    items: [
      { label: "Archive overview", href: "/archive" },
      ...archiveCategories.map((category) => ({
        label: category.label,
        href:
          "href" in category && category.href
            ? category.href
            : `/archive/${category.slug}`,
      })),
      {
        label: "Archive item page",
        href: "/archive/photographs/sample-item",
      },
    ],
  },
  {
    title: "About",
    href: "/about",
    items: [
      { label: "About the archive", href: "/about" },
      { label: "Contributors & acknowledgements", href: "/about/contributors" },
      { label: "The team", href: "/about/team" },
      { label: "Copyright & usage", href: "/about/copyright" },
      { label: "Contribute & contact", href: "/about/contribute" },
    ],
  },
  {
    title: "Design pages",
    href: "/typography",
    items: [
      { label: "Typography and tokens", href: "/typography" },
      { label: "Visual sitemap", href: "/sitemap" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="site-wrap page-main">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
      <div className="script-grid">
        <p className="margin-note m-0">Site structure</p>
        <div>
          <h1>Sitemap</h1>
          <p className="measure">
            The public menu is Home, Life & Works, Archive and About. The pages
            below are the full structure for this archive.
          </p>
          <hr className="rule my-10" />
          <div className="space-y-12">
            {groups.map((group) => (
              <section key={group.title} className="script-grid">
                <p className="margin-note m-0">
                  <Link href={group.href} className="text-ash no-underline">
                    {group.href}
                  </Link>
                </p>
                <div>
                  <h2>{group.title}</h2>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item.href + item.label}
                        className="grid gap-1 border-t border-[var(--rule)] pt-2 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-6"
                      >
                        <span className="margin-note">{item.href}</span>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
