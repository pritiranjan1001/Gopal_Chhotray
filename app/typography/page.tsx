import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Typography",
};

const tokens = [
  { name: "Conch", value: "#F4F5F1", use: "Page background", swatch: "var(--conch)" },
  { name: "Lampblack", value: "#1C1A1D", use: "Body text", swatch: "var(--lampblack)" },
  { name: "Indigo", value: "#1F2F55", use: "Links, opening panel, footer", swatch: "var(--indigo)" },
  { name: "Hingula", value: "#902E24", use: "Current page, focus, timeline marks", swatch: "var(--hingula)" },
  { name: "Haritala", value: "#B58B32", use: "Thin rules on indigo only", swatch: "var(--haritala)" },
  { name: "Ash", value: "#5F5D63", use: "Captions and margin notes", swatch: "var(--ash)" },
];

export default function TypographyPage() {
  return (
    <div className="site-wrap page-main">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Typography" }]}
      />
      <div className="script-grid">
        <p className="margin-note m-0">Design system</p>
        <div>
          <h1>Typography and tokens</h1>
          <p className="measure">
            Pages are set like a printed play script. The narrow column holds
            dates, credits and sources. The wide column holds the reading text.
          </p>

          <hr className="rule my-10" />

          <section>
            <h2>Colour</h2>
            <ul className="mt-6 space-y-4">
              {tokens.map((token) => (
                <li key={token.name} className="script-grid items-center">
                  <span
                    className="block h-10 w-full border border-[var(--rule-strong)]"
                    style={{ background: token.swatch }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="m-0">
                      {token.name}{" "}
                      <span className="text-ash">{token.value}</span>
                    </p>
                    <p className="caption m-0">{token.use}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <hr className="rule my-10" />

          <section>
            <h2>Type</h2>
            <div className="mt-6 space-y-8">
              <div className="script-grid">
                <p className="margin-note m-0">Headings</p>
                <p className="m-0 font-display text-[2.4rem] leading-tight">
                  Manrope
                </p>
              </div>
              <div className="script-grid">
                <p className="margin-note m-0">Body</p>
                <p className="measure m-0">
                  Manrope is used for reading text. The measure is kept between
                  sixty and seventy-two characters, with a line height of 1.68.
                  Text is left aligned and set in sentence case.
                </p>
              </div>
              <div className="script-grid">
                <p className="margin-note m-0">Interface</p>
                <p className="m-0 font-ui text-[1.15rem]">
                  Manrope is used for navigation, captions and supporting text.
                </p>
              </div>
              <div className="script-grid">
                <p className="margin-note m-0">Labels</p>
                <p className="m-0 font-[family-name:var(--font-meta)] text-[0.78rem] tracking-[0.14em] uppercase">
                  Manrope
                </p>
              </div>
              <div className="script-grid">
                <p className="margin-note m-0">Odia</p>
                <p lang="or" className="odia m-0 text-[1.45rem]">
                  ଗୋପାଳ ଛୋଟରାୟ
                </p>
              </div>
            </div>
          </section>

          <hr className="rule my-10" />

          <section>
            <h2>Margin column</h2>
            <div className="script-grid mt-6">
              <p className="margin-note m-0">1946</p>
              <p className="measure m-0">
                On a wide screen the year or credit sits in the left margin. On a
                narrow screen the same note sits above the entry.
              </p>
            </div>
          </section>

          <hr className="rule my-10" />

          <section>
            <h2>Links, captions and placeholders</h2>
            <p>
              A text link is set in indigo, such as{" "}
              <a href="/life">Brief biography</a>. Missing material is marked
              plainly.
            </p>
            <p className="placeholder">[Biography to be supplied]</p>
            <figure className="archive-mount mt-8 max-w-sm">
              <div className="flex aspect-[4/5] items-center justify-center border border-[var(--rule)] bg-conch px-6 text-center text-ash">
                [Photograph to be supplied]
              </div>
              <figcaption className="caption mt-3">
                Caption and credit sit under the mount.
              </figcaption>
            </figure>
          </section>
        </div>
      </div>
    </div>
  );
}
