import { useEffect } from "react";
import hero from "../../assets/greenery-hero.webp";
import plantWall from "../../assets/greenery-living-wall.webp";
import { Brand, legalPages } from "../components/Page";
import { ContactInformation, SupportForm } from "../components/SupportForm";
import { contact } from "../contact";
import "./home.css";

const services = [
  {
    name: "Interior landscaping",
    path: "interior-landscaping",
    description: "Custom plant installations and regular care for commercial interiors.",
  },
  {
    name: "Event floral design",
    path: "event-floral-design",
    description: "Flowers and décor designed around your venue and occasion.",
  },
  {
    name: "Foliage rentals",
    path: "gallery-1",
    description: "Live plants for trade shows, meetings, and special events.",
  },
  {
    name: "Living walls",
    path: "plant-walls",
    description: "Vertical gardens for offices, homes, and gathering spaces.",
  },
  {
    name: "Holiday décor",
    path: "holiday-decor",
    description: "Seasonal installations that suit your space and celebrations.",
  },
  {
    name: "Weddings",
    path: "weddings",
    description: "Floral arrangements and décor tailored to your wedding.",
  },
  {
    name: "TV & film",
    path: "tv-film",
    description: "Plant and floral installations for sets and productions.",
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/greeneryproductions/",
    icon: (
      <path d="M14 23V13h3.4l.5-4H14V6.5c0-1.2.3-2 2-2h2.1V1.1A28 28 0 0 0 15.1 1C12 1 10 2.9 10 6.2V9H6.7v4H10v10z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/greenery_productions/",
    icon: (
      <>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.7" cy="6.4" r="1.25" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/greenery-productions/",
    icon: (
      <>
        <circle cx="4.1" cy="4.2" r="2.3" />
        <path d="M2 8h4.2v14H2zM9 8h4v1.9c.9-1.5 2.2-2.2 4-2.2 3.6 0 5 2.2 5 5.7V22h-4.2v-7.7c0-1.9-.6-2.9-2.2-2.9-1.7 0-2.4 1.2-2.4 2.9V22H9z" />
      </>
    ),
  },
];

function SocialLinks() {
  return (
    <nav aria-label="Social media" className="landing-social">
      {socialLinks.map(({ label, href, icon }) => (
        <a key={label} href={href}>
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            {icon}
          </svg>
          {label}
        </a>
      ))}
    </nav>
  );
}

export default function Home() {
  useEffect(() => {
    const section = window.location.hash.slice(1);
    if (section) document.getElementById(section)?.scrollIntoView();
  }, []);

  return (
    <>
      <main>
        <section className="landing-hero" aria-labelledby="landing-title">
          <img
            className="landing-hero-photo"
            src={hero}
            alt=""
            width="1500"
            height="1000"
            fetchPriority="high"
          />
          <div className="frame landing-hero-inner">
            <div className="landing-masthead">
              <Brand />
              <nav aria-label="Home navigation">
                <a href="#services">Services</a>
                <a href="#support">Contact</a>
                <a href={`mailto:${contact.email}`}>Email us</a>
              </nav>
            </div>
            <div className="landing-intro">
              <h1 id="landing-title">
                Greenery
                <br />
                Productions
              </h1>
              <p>Interior landscaping, floral design, and plant rentals for spaces and events.</p>
              <a className="landing-button" href="#services">
                Explore our services <span aria-hidden="true">↓</span>
              </a>
              <SocialLinks />
            </div>
          </div>
        </section>

        <section id="services" className="frame landing-services" aria-labelledby="services-title">
          <h2 id="services-title">Our services</h2>
          <div className="landing-services-layout">
            <figure className="landing-feature">
              <img
                src={plantWall}
                alt="Framed moss and sculptural branches in a commercial interior"
                width="512"
                height="512"
                loading="lazy"
              />
            </figure>
            <ul className="landing-service-list">
              {services.map(({ name, path, description }) => (
                <li key={path}>
                  <a href={`${contact.website}${path}`}>
                    <div>
                      <h3>{name}</h3>
                      <p>{description}</p>
                    </div>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer id="support" className="landing-footer" aria-labelledby="support-heading">
        <div className="frame">
          <h2 id="support-heading">Contact &amp; support</h2>
          <div className="landing-support-layout">
            <div className="landing-contact">
              <ContactInformation />
              <SocialLinks />
              <nav aria-label="Company links" className="landing-company-links">
                <a href={contact.website}>Company website ↗</a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.street}, ${contact.city}`)}`}
                >
                  Get directions ↗
                </a>
              </nav>
            </div>
            <SupportForm />
          </div>
          <div className="landing-footer-bottom">
            <Brand />
            <nav aria-label="Legal">
              {legalPages.map(({ href, label }) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
