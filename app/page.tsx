import Link from "next/link";
import { HomeArchive } from "@/components/home/HomeArchive";
import { HomeBooks } from "@/components/home/HomeBooks";
import { HomeHero } from "@/components/home/HomeHero";
import { homeContent } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <nav aria-label="Forms of work" className="home-forms" id="after-hero">
        <ul>
          {homeContent.forms.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <HomeBooks />

      <HomeArchive />

      <section className="home-close">
        <div className="site-wrap home-close-grid">
          <Link href="/life" className="home-close-link">
            Life & Works
          </Link>
          <Link href="/studies" className="home-close-link">
            Works on Gopal Chhotray
          </Link>
        </div>
      </section>
    </>
  );
}
