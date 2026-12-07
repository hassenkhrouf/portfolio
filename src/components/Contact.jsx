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
        <Reveal className="panel contact">
          <p className="label label--center">{t.contact.eyebrow}</p>
          <h2 className="h2">
            {t.contact.titleLead}
            <em>{t.contact.titleAccent}</em>
          </h2>
          <p className="contact__text">{t.contact.body}</p>

          <div className="contact__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="copy" onClick={copyEmail}>
              {copied ? t.contact.copied : t.contact.copy}
            </button>
          </div>

          <ul className="contact__links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <span aria-hidden="true">@</span>
                {t.contact.email}
                <small>{profile.email}</small>
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phoneHref}`}>
                <span aria-hidden="true">tel</span>
                {t.contact.call}
                <small>{profile.phone}</small>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span aria-hidden="true">in</span>
                {t.contact.linkedin}
                <small>linkedin.com/in/hassenkhrouf</small>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <span aria-hidden="true">{"</>"}</span>
                {t.contact.github}
                <small>github.com/hassenkhrouf</small>
              </a>
            </li>
          </ul>

          <p className="contact__text contact__meta">{t.contact.meta}</p>

          <a className="btn contact__cv" href={profile.cv} download>
            {t.contact.cv}
            <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
