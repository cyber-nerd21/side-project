import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  Globe,
  MapPin,
  Plus,
} from "lucide-react";
import { portfolio as profile } from "../data/portfolio";
import { Clock, CopyLink, Header, Motion } from "../components/Interactions";
import { Wireframe } from "../components/Artwork";
import { Skyline } from "../components/Skyline";
import { OrderFlow } from "../components/OrderFlow";
import { Network } from "../components/Network";

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="eyebrow flex items-center gap-3">
      <span aria-hidden="true">{number}</span><i />{children}
    </div>
  );
}

function Hero() {
  const { role, company } = profile.experience[0];
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="wrap hero-layout">
        <div className="intro">
          <div className="eyebrow specialty flex items-center">
            <span aria-hidden="true" />{profile.specialty}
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
          <p className="position">{role} at <strong>{company}</strong></p>
          <p className="statement">{profile.statement}</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a href="#about" className="button filled">Explore my work <ArrowDownRight size={19} /></a>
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

function Journey() {
  const education = profile.education;
  return (
    <section id="journey" className="journey section-pad" aria-labelledby="journey-heading">
      <div className="wrap wide-grid">
        <div className="journey-title">
          <SectionLabel number="03">Experience & education</SectionLabel>
          <h2 className="section-title" id="journey-heading">My <i>journey</i><em>.</em></h2>
        </div>
        <div className="timeline">
          {profile.experience.map((job) => (
            <article className="reveal" key={job.dates}>
              <p className="date">{job.dates}</p>
              <h3>{job.role}</h3>
              <p className="organization">{job.company}</p>
              <p>{job.location} <br />{job.type}</p>
              <p>{job.description}</p>
            </article>
          ))}
          <article className="reveal">
            <p className="date">{education.dates}</p>
            <h3>{education.degree}</h3>
            <p className="organization">{education.field}</p>
            <p>{education.college}<br />{education.university}</p>
            <p>{education.description}</p>
            <details className="activities">
              <summary>Campus activities <Plus size={17} /></summary>
              <ul>{education.activities.map((label) => <li key={label}>{label}</li>)}</ul>
            </details>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { email, phone, linkedin, resume, closing, name, location } = profile;
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-stage">
        <div className="wrap contact-copy reveal">
          <SectionLabel number="04">Contact</SectionLabel>
          <h2 className="section-title" id="contact-heading">Let’s <i>connect</i><em>.</em></h2>
          <p>{closing}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {email && <a className="button filled" href={`mailto:${email}`}>Email me <ArrowUpRight size={18} /></a>}
            {phone && <a className="inline-link" href={`tel:${phone}`}>{phone} <ArrowUpRight size={17} /></a>}
            {linkedin && <a className="inline-link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={17} /></a>}
            {resume && <a className="inline-link" href={resume} download>Résumé <Download size={16} /></a>}
            <CopyLink />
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
        <Journey />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
