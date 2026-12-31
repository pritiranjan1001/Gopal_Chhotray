"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { mainNav, type NavItem } from "@/config/nav";
import { site } from "@/config/site";

function sectionIsCurrent(item: NavItem, pathname: string) {
  if (item.href === "/") {
    return pathname === "/";
  }

  if (item.label === "Life & Works") {
    return (
      pathname.startsWith("/life") ||
      pathname.startsWith("/works") ||
      pathname.startsWith("/studies")
    );
  }

  if (item.label === "Archive") {
    return pathname.startsWith("/archive") || pathname.startsWith("/awards");
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function linkIsCurrent(href: string, pathname: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href;
}

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuId = useId();

  function closeMenus() {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    headerRef.current?.classList.remove("is-hidden");
  }, [pathname]);

  useEffect(() => {
    if (openMenu || mobileOpen) {
      headerRef.current?.classList.remove("is-hidden");
    }
  }, [mobileOpen, openMenu]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) {
      return;
    }

    let lastY = window.scrollY;

    const showHeader = () => {
      header.classList.remove("is-hidden");
    };

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const menuOpen = openMenu !== null || mobileOpen;
      const headerFocused = header.contains(document.activeElement);

      if (menuOpen || headerFocused || y <= 12) {
        showHeader();
      } else if (y > lastY + 8) {
        header.classList.add("is-hidden");
      } else if (y < lastY - 8) {
        showHeader();
      }

      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", showHeader);

    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", showHeader);
      showHeader();
    };
  }, [mobileOpen, openMenu]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="site-wrap site-header-bar">
        <Link
          href="/"
          className="site-brand text-lampblack no-underline hover:text-lampblack"
          onClick={closeMenus}
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => {
              const current = sectionIsCurrent(item, pathname);
              const hasPanel = Boolean(item.columns || item.links);
              const expanded = openMenu === item.label;

              return (
                <li key={item.label} className="relative">
                  {hasPanel ? (
                    <button
                      type="button"
                      className={`border-0 bg-transparent p-0 font-ui text-[0.98rem] ${
                        current ? "text-hingula" : "text-lampblack"
                      }`}
                      aria-expanded={expanded}
                      aria-controls={`${item.label}-panel`}
                      onClick={() =>
                        setOpenMenu((value) => (value === item.label ? null : item.label))
                      }
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={`no-underline ${current ? "text-hingula" : "text-lampblack"}`}
                      aria-current={current ? "page" : undefined}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                  )}

                  {hasPanel && expanded ? (
                    <div
                      id={`${item.label}-panel`}
                      className={`nav-panel ${item.columns ? "nav-panel-wide" : "nav-panel-narrow"}`}
                    >
                      {item.columns ? (
                        <div className="grid grid-cols-3 gap-8">
                          {item.columns.map((column) => (
                            <div key={column.heading}>
                              <p className="mb-3 font-display text-[1.15rem] text-lampblack">
                                {column.heading}
                              </p>
                              <ul className="space-y-2">
                                {column.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      className={`no-underline ${
                                        linkIsCurrent(link.href, pathname)
                                          ? "text-hingula"
                                          : "text-indigo"
                                      }`}
                                      aria-current={
                                        linkIsCurrent(link.href, pathname)
                                          ? "page"
                                          : undefined
                                      }
                                      onClick={closeMenus}
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="space-y-2">
                          {item.links?.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className={`no-underline ${
                                  linkIsCurrent(link.href, pathname)
                                    ? "text-hingula"
                                    : "text-indigo"
                                }`}
                                aria-current={
                                  linkIsCurrent(link.href, pathname) ? "page" : undefined
                                }
                                onClick={closeMenus}
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="border-0 bg-transparent p-0 font-ui text-[0.98rem] text-lampblack lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id={mobileMenuId}
          className="fixed inset-0 z-50 overflow-y-auto bg-conch lg:hidden"
        >
          <div className="site-wrap flex items-center justify-between py-5">
            <p className="m-0 font-display text-[1.45rem] leading-none">{site.name}</p>
            <button
              type="button"
              className="border-0 bg-transparent p-0 font-ui text-[0.98rem]"
              onClick={() => {
                setMobileOpen(false);
                menuButtonRef.current?.focus();
              }}
            >
              Close
            </button>
          </div>
          <nav aria-label="Main" className="site-wrap pb-16">
            <ul className="border-t border-[var(--rule)]">
              {mainNav.map((item) => {
                const current = sectionIsCurrent(item, pathname);
                const hasPanel = Boolean(item.columns || item.links);
                const expanded = mobileSection === item.label;

                return (
                  <li key={item.label} className="border-b border-[var(--rule)] py-4">
                    {hasPanel ? (
                      <>
                        <button
                          type="button"
                          className={`border-0 bg-transparent p-0 font-display text-[1.55rem] ${
                            current ? "text-hingula" : "text-lampblack"
                          }`}
                          aria-expanded={expanded}
                          onClick={() =>
                            setMobileSection((value) =>
                              value === item.label ? null : item.label,
                            )
                          }
                        >
                          {item.label}
                        </button>
                        {expanded ? (
                          <div className="mt-4 space-y-5">
                            {item.columns
                              ? item.columns.map((column) => (
                                  <div key={column.heading}>
                                    <p className="mb-2 font-display text-[1.15rem]">
                                      {column.heading}
                                    </p>
                                    <ul className="space-y-2">
                                      {column.links.map((link) => (
                                        <li key={link.href}>
                                          <Link
                                            href={link.href}
                                            className={`no-underline ${
                                              linkIsCurrent(link.href, pathname)
                                                ? "text-hingula"
                                                : "text-indigo"
                                            }`}
                                            onClick={closeMenus}
                                          >
                                            {link.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))
                              : item.links?.map((link) => (
                                  <div key={link.href}>
                                    <Link
                                      href={link.href}
                                      className={`no-underline ${
                                        linkIsCurrent(link.href, pathname)
                                          ? "text-hingula"
                                          : "text-indigo"
                                      }`}
                                      onClick={closeMenus}
                                    >
                                      {link.label}
                                    </Link>
                                  </div>
                                ))}
                          </div>
                        ) : null}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={`font-display text-[1.55rem] no-underline ${
                          current ? "text-hingula" : "text-lampblack"
                        }`}
                        aria-current={current ? "page" : undefined}
                        onClick={closeMenus}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
