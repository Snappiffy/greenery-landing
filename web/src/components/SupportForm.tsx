import { useState, type FormEvent } from "react";
import { contact } from "../contact";

export function SupportForm() {
  const [status, setStatus] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    function readField(key: string) {
      const value = fields.get(key);
      return typeof value === "string" ? value.trim() : "";
    }

    const name = readField("name");
    const email = readField("email");
    const subject = readField("subject");
    const message = readField("message");

    if (!name || !email || !subject || !message) {
      setStatus("Please complete all four fields.");
      return;
    }

    const body = `${message}\n\nName: ${name}\nReply email: ${email}`;
    const url = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, "_self");
    setStatus("Send the draft from your email app to complete your request.");
  }

  return (
    <form
      className="support-form panel"
      onSubmit={openDraft}
      onInput={() => setStatus("")}
      aria-labelledby="form-title"
    >
      <h2 id="form-title">Contact our team</h2>
      <p>All fields are required. The form opens a draft in your email app.</p>
      <div className="form-fields">
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            placeholder="Jane Smith"
            maxLength={180}
            required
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
          />
        </label>
        <label>
          Subject
          <input name="subject" placeholder="How can we help?" maxLength={180} required />
        </label>
        <label>
          Message
          <textarea
            name="message"
            placeholder="Tell us a little about your request."
            maxLength={3000}
            required
          />
        </label>
      </div>
      {status && <p role="status">{status}</p>}
      <button type="submit">Open email draft →</button>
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
