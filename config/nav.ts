export type NavLink = {
  label: string;
  href: string;
};

export type NavColumn = {
  heading: string;
  links: NavLink[];
};

export type NavItem =
  | {
      label: string;
      href: string;
      columns?: undefined;
      links?: undefined;
    }
  | {
      label: string;
      href: string;
      columns: NavColumn[];
      links?: undefined;
    }
  | {
      label: string;
      href: string;
      columns?: undefined;
      links: NavLink[];
    };

export const workCategories = [
  { slug: "theatre", label: "Theatre" },
  { slug: "cinema", label: "Cinema" },
  { slug: "radio", label: "Radio" },
  { slug: "television", label: "Television" },
  { slug: "books", label: "Published books" },
  { slug: "translations", label: "Translations & other writings" },
] as const;

export const studyCategories = [
  { slug: "books", label: "Books & monographs" },
  { slug: "articles", label: "Articles & essays" },
  { slug: "research", label: "Research papers & dissertations" },
  { slug: "special-issues", label: "Special issues" },
] as const;

export const archiveCategories = [
  { slug: "photographs", label: "Photographs" },
  { slug: "letters", label: "Letters & correspondence" },
  { slug: "manuscripts", label: "Handwritten manuscripts" },
  { slug: "awards", label: "Awards & recognition", href: "/awards" },
  { slug: "documents", label: "Articles & documents" },
  { slug: "clippings", label: "News & magazine clippings" },
] as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Life & Works",
    href: "/life",
    columns: [
      {
        heading: "Life",
        links: [
          { label: "Brief biography", href: "/life" },
          { label: "Timeline", href: "/life/timeline" },
          { label: "Family tree", href: "/life/family-tree" },
          { label: "Career journey", href: "/life/career" },
        ],
      },
      {
        heading: "Works by Gopal Chhotray",
        links: [
          { label: "All works", href: "/works" },
          ...workCategories.map((category) => ({
            label: category.label,
            href: `/works/${category.slug}`,
          })),
        ],
      },
      {
        heading: "Works on Gopal Chhotray",
        links: [
          { label: "All studies", href: "/studies" },
          ...studyCategories.map((category) => ({
            label: category.label,
            href: `/studies/${category.slug}`,
          })),
        ],
      },
    ],
  },
  {
    label: "Archive",
    href: "/archive",
    links: [
      { label: "All archive material", href: "/archive" },
      ...archiveCategories.map((category) => ({
        label: category.label,
        href: "href" in category && category.href ? category.href : `/archive/${category.slug}`,
      })),
    ],
  },
  {
    label: "About",
    href: "/about",
    links: [
      { label: "About the archive", href: "/about" },
      { label: "Contributors & acknowledgements", href: "/about/contributors" },
      { label: "The team", href: "/about/team" },
      { label: "Copyright & usage", href: "/about/copyright" },
      { label: "Contribute & contact", href: "/about/contribute" },
    ],
  },
];

export const footerSections: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Life & Works", href: "/life" },
  { label: "Works", href: "/works" },
  { label: "Works on Gopal Chhotray", href: "/studies" },
  { label: "Archive", href: "/archive" },
  { label: "Awards", href: "/awards" },
  { label: "About", href: "/about" },
  { label: "Contribute", href: "/about/contribute" },
];

export function categoryLabel(
  list: readonly { slug: string; label: string }[],
  slug: string,
): string | undefined {
  return list.find((item) => item.slug === slug)?.label;
}
