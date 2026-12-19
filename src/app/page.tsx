import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Download,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  PanelsTopLeft,
  Plus,
  Workflow,
} from "lucide-react";
import { portfolio as profile } from "../data/portfolio";
import { Clock, Header, Motion } from "../components/Interactions";
import { ScrollProgress } from "../components/PageEffects";
import { Wireframe } from "../components/Artwork";
import { Skyline } from "../components/Skyline";
import { OrderFlow } from "../components/OrderFlow";
import { Network } from "../components/Network";
import { InventoryTracker, SalesDashboard, TaskManager } from "../components/ProjectDemos";

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="eyebrow flex items-center gap-3">
      <span aria-hidden="true">{number}</span><i />{children}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="wrap hero-layout">
        <div className="intro">
          <div className="eyebrow specialty flex items-center">
            <span aria-hidden="true" />Personal portfolio
          </div>
          <h1 aria-label={profile.name}>
            {profile.name.split(" ").map((word, i) => (
              <span key={word} className="name-word" aria-hidden="true">
                {i > 0 && " "}
                {Array.from(word).map((letter, index) => (
                  <span key={index} style={{ "--index": index + i * 6 } as React.CSSProperties}>{letter}</span>
                ))}
              </span>
            ))}
            <span className="period" aria-hidden="true" />
          </h1>
          <p className="position">{profile.specialty}</p>
          <p className="statement">{profile.statement}</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a href="#projects" className="button filled">Explore my work <ArrowDownRight size={19} /></a>
            {profile.resume && <a className="inline-link" href={profile.resume} download>Résumé <Download size={16} /></a>}
          </div>
        </div>
        <Skyline topics={profile.expertise.map((item) => item.title)} />
        <div className="hero-footer flex items-center justify-between">
          <a href="#about" className="scroll-link inline-flex items-center gap-3">
            <span className="circle"><ArrowDown size={17} strokeWidth={1.65} /></span>
            Scroll to explore
          </a>
          <div className="local flex items-center">
            <Globe size={17} strokeWidth={1.55} aria-hidden="true" />
            {profile.city}
            <i aria-hidden="true" />
            <Clock timeZone={profile.timeZone} />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about" aria-labelledby="about-heading">
      <div className="wrap about-layout">
        <div className="about-copy reveal">
          <SectionLabel number="01">About me</SectionLabel>
          <h2 id="about-heading" className="intro-line">
            {profile.intro[0]} <em>{profile.intro[1]}</em>
          </h2>
          <div className="body-copy">
            {profile.bio.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
        {profile.portrait && <Image className="portrait" src={profile.portrait} width={440} height={520} alt={profile.name} />}
        <OrderFlow steps={profile.orderSteps} illustration={<Network />} />
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="expertise section-pad" id="expertise" aria-labelledby="expertise-heading">
      <div className="wrap wide-grid">
        <div className="expertise-art">
          <SectionLabel number="02">What I do</SectionLabel>
          <h2 id="expertise-heading" className="section-title">Expertise<em>.</em></h2>
          <Wireframe />
        </div>
        <div className="topics reveal">
          {profile.expertise.map(({ title, description }, index) => (
            <details id={`topic-${index}`} key={title} name="topics" open={index === 0}>
              <summary>
                <span className="counter">0{index + 1}</span>
                {title}
                <Plus strokeWidth={1.4} aria-hidden="true" />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const demos = { sales: SalesDashboard, inventory: InventoryTracker, tasks: TaskManager };

function TechnologyTags({ tools }: { tools: readonly string[] }) {
  return (
    <ul className="tech-tags" aria-label="Technologies">
      {tools.map((tool) => <li key={tool}>{tool}</li>)}
    </ul>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects section-pad" aria-labelledby="projects-heading">
      <div className="wrap">
        <SectionLabel number="03">Interactive demos</SectionLabel>
        <h2 className="section-title" id="projects-heading">Tech <i>projects</i><em>.</em></h2>
        <div className="project-grid">
          {profile.projects.map(({ id, title, description, stack }) => {
            const Demo = demos[id];
            return (
              <article className="project reveal" key={id} aria-labelledby={`project-${id}`}>
                <div className={`project-preview preview-${id}`}>
                  <Demo />
                </div>
                <h3 id={`project-${id}`}>{title}</h3>
                <p>{description}</p>
                <TechnologyTags tools={stack} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const technologyIcons = { code: CodeXml, web: PanelsTopLeft, business: Workflow };

function Technologies() {
  return (
    <section id="technologies" className="technologies section-pad" aria-labelledby="technologies-heading">
      <div className="wrap wide-grid">
        <div>
          <SectionLabel number="04">Tools & systems</SectionLabel>
          <h2 className="section-title" id="technologies-heading">Technologies<em>.</em></h2>
          <p className="body-copy">{profile.technologyIntro}</p>
        </div>
        <dl className="toolkit reveal">
          {profile.technologies.map(({ id, category, tools }) => {
            const Icon = technologyIcons[id];
            return (
              <div key={id}>
                <dt><Icon aria-hidden="true" strokeWidth={1.6} />{category}</dt>
                <dd><TechnologyTags tools={tools} /></dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

function Journey() {
  const education = profile.education;
  return (
    <section id="journey" className="journey section-pad" aria-labelledby="journey-heading">
      <div className="wrap wide-grid">
        <div className="journey-title">
          <SectionLabel number="05">Background</SectionLabel>
          <h2 className="section-title" id="journey-heading">My <i>journey</i><em>.</em></h2>
        </div>
        <div className="timeline">
          {profile.experience.map((job) => (
            <article className="reveal" key={job.dates}>
              <h3><BriefcaseBusiness aria-hidden="true" />Experience</h3>
              <h4>{job.company}</h4>
              <p className="qualification">{job.role}</p>
              <p className="date">{job.dates} · {job.type}</p>
              <p>{job.location}</p>
              <p>{job.description}</p>
            </article>
          ))}
          <article className="reveal">
            <h3><GraduationCap aria-hidden="true" />Education</h3>
            <h4>{education.university}</h4>
            <p className="qualification"><abbr title={education.degree}>B.E.</abbr> in {education.field}</p>
            <p className="date">{education.dates}</p>
            <p>{education.college}</p>
            <p>{education.description}</p>
            <div className="activities">
              <h5>Campus activities</h5>
              <ul>{education.activities.map((label) => <li key={label}>{label}</li>)}</ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { email, whatsapp, linkedin, resume, closing, name, location } = profile;
  const contacts = [
    { label: "WhatsApp", icon: MessageCircle, href: whatsapp && `https://wa.me/${whatsapp.replace(/\D/g, "")}` },
    { label: "Gmail", icon: Mail, href: email && `mailto:${email}` },
    { label: "LinkedIn", icon: Linkedin, href: linkedin },
  ];
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-stage">
        <div className="wrap contact-copy reveal">
          <SectionLabel number="06">Contact</SectionLabel>
          <h2 className="section-title" id="contact-heading">Let’s <i>connect</i><em>.</em></h2>
          <p>{closing}</p>
          <div className="contact-methods">
            {contacts.map(({ label, icon: Icon, href }) => {
              const content = <><Icon size={18} aria-hidden="true" />{label}</>;
              return href ? (
                <a key={label} className="button outline-button" href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <button key={label} className="button" disabled title="Contact details coming soon">
                  {content}
                </button>
              );
            })}
            {resume && <a className="inline-link" href={resume} download>Résumé <Download size={16} /></a>}
          </div>
        </div>
      </div>
      <footer className="wrap footer-row flex flex-wrap items-center justify-between gap-5">
        <span>© {new Date().getFullYear()} {name}</span>
        <span className="flex items-center gap-2"><MapPin strokeWidth={1.7} size={15} /> {location}</span>
        <a className="group inline-flex items-center gap-3" href="#home">
          Back to top <span className="circle"><ArrowUp size={16} /></span>
        </a>
      </footer>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#about" className="skip">Skip introduction</a>
      <Header name={profile.name} />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Technologies />
        <Journey />
        <Contact />
      </main>
      <Motion />
      <ScrollProgress />
    </>
  );
}
