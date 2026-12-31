import Link from "next/link";
import { footerSections } from "@/config/nav";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">{site.name}</p>
            <p className="footer-life">{site.lifespan}</p>
          </div>
          <a href={`mailto:${site.contactEmail}`} className="footer-mail">
            {site.contactEmail}
          </a>
        </div>

        <nav aria-label="Footer" className="footer-nav">
          <ul>
            {footerSections.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer-orgs">
          {site.organisations.map((organisation) => (
            <li key={organisation.name}>
              {organisation.href ? (
                <a href={organisation.href}>{organisation.name}</a>
              ) : (
                <span>
                  {organisation.name}
                  <em>[URL to be supplied]</em>
                </span>
              )}
            </li>
          ))}
        </ul>

        <p className="footer-copy">[Copyright and usage note to be supplied]</p>
      </div>
    </footer>
  );
}
