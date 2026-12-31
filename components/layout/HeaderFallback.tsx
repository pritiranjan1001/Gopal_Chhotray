import Link from "next/link";
import { mainNav } from "@/config/nav";
import { site } from "@/config/site";

export function HeaderFallback() {
  return (
    <header className="site-header">
      <div className="site-wrap site-header-bar">
        <Link
          href="/"
          className="site-brand text-lampblack no-underline hover:text-lampblack"
        >
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-lampblack no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="font-ui text-[0.98rem] lg:hidden">Menu</span>
      </div>
    </header>
  );
}
