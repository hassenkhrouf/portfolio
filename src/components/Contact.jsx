import { useState } from "react";
import Reveal from "./Reveal";
import { profile } from "../i18n";

export default function Contact({ t }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <Reveal className="contact">
          <div className="contact__copy">
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2 className="h2">{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <p className="contact__meta">{t.contact.meta}</p>
          </div>

          <div className="contact__actions">
            <div className="contact__email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" onClick={copyEmail} className="copy">
                {copied ? t.contact.copied : t.contact.copy}
              </button>
            </div>

            <div className="contact__grid">
              <a href={`mailto:${profile.email}`}>{t.contact.email} ↗</a>
              <a href={`tel:${profile.phoneHref}`}>{t.contact.call} ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {t.contact.linkedin} ↗
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                {t.contact.github} ↗
              </a>
              <a href={profile.cv} download>
                {t.contact.cv} ↓
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
