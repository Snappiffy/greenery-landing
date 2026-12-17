import { useEffect, type ReactNode } from "react";
import logo from "../../assets/greenary-logo.png";
import hero from "../../assets/greenery-hero.webp";
import { contact } from "../contact";

export const legalPages = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
] as const;

export function Brand() {
  return (
    <a href="/" className="brand" aria-label="Greenery Productions home">
      <img className="brand-logo" src={logo} alt="" width={414} height={603} />
      <span>
        <span className="wordmark">Greenery</span>
        <span className="wordmark-sub">Productions Inc.</span>
      </span>
    </a>
  );
}

export function Page({
  route,
  title,
  description,
  category = "Legal resources",
  children,
}: {
  route?: (typeof legalPages)[number]["href"];
  title: string;
  description: string;
  category?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    document.title = `${title} | Greenery Productions`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);

  return (
    <>
      {route === "/privacy" && (
        <header className="site-header">
          <div className="frame header-inner">
            <Brand />
            <nav className="navigation" aria-label="Main navigation">
              {legalPages.map(({ href, label }) => (
                <a key={href} href={href} aria-current={route === href ? "page" : undefined}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>
      )}
      <section className="hero" aria-labelledby="page-title">
        <div className="frame">
          <div className="hero-copy">
            <p className="eyebrow">{category}</p>
            <h1 id="page-title">{title}</h1>
            <p className="description">{description}</p>
          </div>
        </div>
        <div className="hero-image" aria-hidden="true">
          <img src={hero} alt="" width="1500" height="1000" />
        </div>
      </section>
      <main className="frame main">{children}</main>
      <footer className="site-footer">
        <div className="frame footer-inner">
          <Brand />
          <p>
            {contact.street} · {contact.city}
          </p>
          <a href={contact.website}>Company website ↗</a>
        </div>
      </footer>
    </>
  );
}
