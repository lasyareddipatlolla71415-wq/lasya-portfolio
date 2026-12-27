
"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Download,
  FileText,
  Send,
  User,
  Tag,
  MessageCircle,
} from "lucide-react";

import s from "./contact.module.css";

function Github({
  size = 34,
  strokeWidth = 1.6,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.76.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.69.83.57A12 12 0 0024 12C24 5.37 18.63 0 12 0z" />
    </svg>
  );
}

function Linkedin({
  size = 34,
  strokeWidth = 1.6,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.34V8.99h3.42v1.56h.05a3.75 3.75 0 013.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.29zM5.32 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zm1.78 13.02H3.54V8.99H7.1v11.46zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

const email = "lasyareddipatlolla71415@gmail.com";

const links = [
  {
    Icon: Mail,
    title: "Email",
    text: email,
    url: `mailto:${email}`,
  },
  {
    Icon: Linkedin,
    title: "LinkedIn",
    text: "Patlolla Lasya Reddi",
    url: "https://www.linkedin.com/in/patlolla-lasya-reddi-44a0a734a/",
  },
  {
    Icon: Github,
    title: "GitHub",
    text: "lasyareddipatlolla71415-wq",
    url: "https://github.com/lasyareddipatlolla71415-wq",
  },
  {
    Icon: MapPin,
    title: "Location",
    text: "Hyderabad, India",
    url: "",
  },
];

export default function Contact() {
  const [notice, setNotice] = useState(false);

  return (
    <section className={s.page}>
      <div className={s.layout}>
        <div>
          <p className={s.eyebrow}>
            CONTACT & RESUME
          </p>

          <h1>
            Let’s Build
            <br />
            <em>Something Meaningful.</em>
          </h1>

          <p className={s.intro}>
            Have an idea, opportunity or collaboration
            in mind? I’d love to connect and explore
            it together.
          </p>

          <div className={s.links}>
            {links.map(({ Icon, title, text, url }) => (
              <div className={s.item} key={title}>
                <Icon size={34} strokeWidth={1.6} />

                <div>
                  <h3>{title}</h3>

                  {url ? (
                    <a
                      href={url}
                      target={
                        title === "Email"
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                    >
                      {text}
                    </a>
                  ) : (
                    <p>{text}</p>
                  )}
                </div>

                {url && (
                  <a
                    href={url}
                    aria-label={`Open ${title}`}
                    target={
                      title === "Email"
                        ? undefined
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight size={22} />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className={s.actions}>
            <a
              className={s.primary}
              href="/resume.pdf"
              download
            >
              <Download size={22} />
              Download Resume
            </a>

            <a
              className={s.secondary}
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={22} />
              View Resume Online
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div>
          <img
            className={s.art}
            src="/contact-desk.webp"
            alt="Illustration of laptop, books, coffee and plant"
          />

          <form
            className={s.form}
            onSubmit={(e) => {
              e.preventDefault();

              const data = new FormData(e.currentTarget);

              const subject = String(
                data.get("subject")
              );

              const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;

              window.location.href =
                `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

              setNotice(true);
            }}
          >
            <h2>
              <Send size={36} strokeWidth={1.5} />
              <span>
                Send a <em>Message</em>
              </span>
            </h2>

            <div className={s.fields}>
              <label>
                <User size={20} />
                <input
                  name="name"
                  placeholder="Your Name"
                  aria-label="Your name"
                  required
                />
              </label>

              <label>
                <Mail size={20} />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  aria-label="Your email"
                  required
                />
              </label>
            </div>

            <label>
              <Tag size={20} />
              <input
                name="subject"
                placeholder="Subject"
                aria-label="Subject"
                required
              />
            </label>

            <label className={s.message}>
              <MessageCircle size={20} />

              <textarea
                name="message"
                placeholder="Your Message..."
                aria-label="Your message"
                required
                rows={5}
              />
            </label>

            <div className={s.submit}>
              <button
                className={s.primary}
                type="submit"
              >
                <Send size={20} />
                Send Message
              </button>
            </div>

            <p className={s.note} aria-live="polite">
              {notice
                ? "Your email app should open with the draft. Send it there to complete your message."
                : "Opens your email app with a prepared message."}
            </p>
          </form>
        </div>
      </div>

      <footer className={s.footer}>
        <span>✦</span>
        <strong>LR.</strong>
      </footer>
    </section>
  );
}
