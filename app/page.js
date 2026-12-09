import Image from "next/image";
import Scene from "../components/Scene";
import ThemeToggle from "../components/ThemeToggle";
import CopyButton from "../components/CopyButton";
import Interactions from "../components/Interactions";
import {
  site,
  about,
  contact,
  projects,
  jobs,
  education,
  award,
  skills,
} from "../data/content";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=Hello%20Kushal`;

export default function Home() {
  return (
    <>
      <Interactions />
      <header>
        <div className="wrap">
          <a className="brand" href="#top" aria-label={`${site.name} – home`}>
            <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
              <defs>
                <linearGradient id="kp" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ff6b7e" />
                  <stop offset="1" stopColor="#ffb36b" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="16" fill="url(#kp)" />
              <g
                transform="translate(2.5 2.5)"
                fill="none"
                stroke="#0c1a2b"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 17V47M30 17L15 32L31 47" />
                <path d="M38 17V47M38 17H45a7.5 7.5 0 0 1 0 15H38" />
              </g>
              <g
                fill="none"
                stroke="#fff"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 17V47M30 17L15 32L31 47" />
                <path d="M38 17V47M38 17H45a7.5 7.5 0 0 1 0 15H38" />
              </g>
              <circle cx="54" cy="10" r="3" fill="#fff" />
            </svg>
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top">
        <div className="hero">
          <div className="wrap">
            {site.available && (
              <p className="avail">
                <i></i>Available for new projects
              </p>
            )}
            <h1>
              Kushal
              <br />
              Pariyar
            </h1>
            <p>
              <strong>
                {site.role.replace("Software Engineer", "Software engineer")}
              </strong>{" "}
              {site.intro}
            </p>
          </div>
          <Scene />
        </div>

        <section id="about" className="first">
          <div className="wrap">
            <h2>About</h2>
            <p className="aboutp">{about}</p>
          </div>
        </section>

        <section id="work" className="first">
          <div className="wrap">
            <h2>Selected work</h2>
            {projects.map((p) => {
              const img = (
                <Image
                  src={p.image.src}
                  width={p.image.width}
                  height={p.image.height}
                  alt={`Screenshot of ${p.title}`}
                  sizes="(max-width: 820px) 100vw, 560px"
                />
              );
              return (
                <article className="proj" key={p.title}>
                  <div>
                    <h3>{p.title}</h3>
                    <p className="kind">{p.kind}</p>
                    <p className="d">{p.description}</p>
                    <ul className="tags">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {p.link ? (
                      <a className="visit" href={p.link} {...ext}>
                        View project
                      </a>
                    ) : (
                      <span className="soon">Live link coming soon</span>
                    )}
                  </div>
                  {p.link ? (
                    <a
                      className="shot"
                      href={p.link}
                      {...ext}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      {img}
                    </a>
                  ) : (
                    <div className="shot">{img}</div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <h2>Experience</h2>
            {jobs.map((j) => (
              <div className="job" key={j.title}>
                <div>
                  <h3>{j.title}</h3>
                  <p className="co">{j.company}</p>
                  <p className="when">{j.when}</p>
                  <p className="when">{j.where}</p>
                </div>
                <div>
                  <ul>
                    {j.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education">
          <div className="wrap">
            <h2>Education and achievements</h2>
            <div className="edu">
              <div className="ecard">
                <h3>{education.degree}</h3>
                <p className="co">{education.school}</p>
                <p className="when">{education.when}</p>
                <p className="lbl">Relevant coursework</p>
                <ul className="chips">
                  {education.coursework.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="ecard award">
                <svg
                  className="medal"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="24" cy="31" r="10" />
                  <path d="M17 22 12 4h10l2 10M31 22l5-18H26l-2 10" />
                  <path d="M24 26v10M19 31h10" />
                </svg>
                <p className="lbl">Achievement</p>
                <h3>{award.title}</h3>
                <p className="co">{award.event}</p>
                <p className="d">{award.text}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="sk">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3>{s.group}</h3>
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Let’s build something</h2>
            <div className="cbox">
              <div>
                <p>
                  I’m open to new projects and roles. Send me a short note about
                  what you have in mind.
                </p>
                <a className="cta" href={gmail} {...ext}>
                  Send an email
                </a>
              </div>
              <ul className="clist">
                <li>
                  <span>Email</span>
                  <div className="em">
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <CopyButton text={contact.email} />
                  </div>
                </li>
                <li>
                  <span>GitHub</span>
                  <a href={contact.github.href} {...ext}>
                    {contact.github.label}
                  </a>
                </li>
                <li>
                  <span>LinkedIn</span>
                  <a href={contact.linkedin.href} {...ext}>
                    {contact.linkedin.label}
                  </a>
                </li>
                <li>
                  <span>Twitter</span>
                  <a href={contact.twitter.href} {...ext}>
                    {contact.twitter.label}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>{site.footer}</span>
        </div>
      </footer>
    </>
  );
}
