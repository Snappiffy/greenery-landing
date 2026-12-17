import { useState, type FormEvent } from "react";
import { contact } from "../contact";

/** Country dial options. Only US is selectable for now; others reserve UI space. */
const phoneCountries = [
  { code: "US", flag: "🇺🇸", dial: "+1", enabled: true },
  { code: "CA", flag: "🇨🇦", dial: "+1", enabled: false },
  { code: "MX", flag: "🇲🇽", dial: "+52", enabled: false },
  { code: "GB", flag: "🇬🇧", dial: "+44", enabled: false },
] as const;

function normalizeUsPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  const national = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (national.length !== 10) return null;
  // NANP: area code and exchange cannot start with 0 or 1
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(national)) return null;
  return national;
}

function apiBaseUrl() {
  const configured = import.meta.env.VITE_API_URL;
  return typeof configured === "string" ? configured.replace(/\/$/, "") : "";
}

export function SupportForm() {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submitTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    function readField(key: string) {
      const value = fields.get(key);
      return typeof value === "string" ? value.trim() : "";
    }

    const name = readField("name");
    const email = readField("email");
    const country = readField("country");
    const phone = readField("phone");
    const subject = readField("subject");
    const message = readField("message");

    if (!name || !email || !country || !phone || !subject || !message) {
      setStatus("Please complete all fields.");
      return;
    }

    if (country !== "US") {
      setStatus("Only United States phone numbers are accepted right now.");
      return;
    }

    const national = normalizeUsPhone(phone);
    if (!national) {
      setStatus("Enter a valid U.S. phone number, for example (407) 363-9151.");
      return;
    }

    setSubmitting(true);
    setStatus("Sending your request…");

    try {
      const response = await fetch(`${apiBaseUrl()}/support/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          country,
          phone: national,
          subject,
          message,
        }),
      });

      if (!response.ok) {
        let detail = "We could not send your request. Please try again.";
        try {
          const payload = (await response.json()) as { message?: string | string[] };
          if (typeof payload.message === "string") detail = payload.message;
          else if (Array.isArray(payload.message) && payload.message[0]) {
            detail = payload.message[0];
          }
        } catch {
          // keep default detail
        }
        setStatus(detail);
        return;
      }

      form.reset();
      setStatus("Thanks — your request was sent. Our team will get back to you.");
    } catch {
      setStatus("We could not reach support right now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="support-form panel"
      onSubmit={submitTicket}
      onInput={() => setStatus("")}
      aria-labelledby="form-title"
    >
      <h2 id="form-title">Contact our team</h2>
      <p>All fields are required. We will email our team and keep a copy of your request.</p>
      <div className="form-fields">
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            placeholder="Jane Smith"
            maxLength={180}
            required
            disabled={submitting}
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@example.com"
            maxLength={180}
            required
            disabled={submitting}
          />
        </label>
        <div className="phone-field">
          <span className="phone-field-label" id="phone-label">
            Phone number
          </span>
          <div className="phone-field-controls" role="group" aria-labelledby="phone-label">
            <label className="phone-country">
              <span className="visually-hidden">Country</span>
              <select
                name="country"
                autoComplete="country"
                required
                defaultValue="US"
                disabled={submitting}
              >
                {phoneCountries.map((item) => (
                  <option key={item.code} value={item.code} disabled={!item.enabled}>
                    {item.flag} {item.code} {item.dial}
                  </option>
                ))}
              </select>
            </label>
            <label className="phone-number">
              <span className="visually-hidden">U.S. phone number</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                placeholder="(407) 363-9151"
                maxLength={20}
                pattern="[\d\s()+.-]{10,20}"
                title="U.S. phone number, for example (407) 363-9151"
                required
                disabled={submitting}
              />
            </label>
          </div>
        </div>
        <label>
          Subject
          <input
            name="subject"
            placeholder="How can we help?"
            maxLength={180}
            required
            disabled={submitting}
          />
        </label>
        <label>
          Message
          <textarea
            name="message"
            placeholder="Tell us a little about your request."
            maxLength={3000}
            required
            disabled={submitting}
          />
        </label>
      </div>
      {status && <p role="status">{status}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}

export function ContactInformation() {
  return (
    <aside className="contact-info panel" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact information</h2>
      <dl>
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>
            <a href={contact.tel}>{contact.phone}</a>
          </dd>
        </div>
        <div>
          <dt>Office address</dt>
          <dd>
            Greenery Productions Inc.
            <br />
            {contact.street}
            <br />
            {contact.city}
          </dd>
        </div>
        <div>
          <dt>Office hours</dt>
          <dd>{contact.hours}</dd>
        </div>
      </dl>
    </aside>
  );
}
