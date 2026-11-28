"use client";

import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import { useEffect, useId, useState, type ReactNode } from "react";
import { ClipboardList, HandHelping, MessageCircle, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";
import type { Skill } from "../content/profile";
import { useLanguage } from "./LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { WritingArticleBody } from "./writing/WritingArticleBody";
import { useParagraphAlignment } from "./useParagraphAlignment";

const contactLinkClassName = "font-normal underline decoration-focus decoration-1 underline-offset-2 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus";

const skillIcons: Record<Skill["id"], LucideIcon> = {
  communication: MessageCircle,
  assistance: HandHelping,
  sterilization: ShieldCheck,
  documentation: ClipboardList,
  teamwork: UsersRound
};

function ContentSection({ title, children, variant = "default" }: { title: string; children: ReactNode; variant?: "default" | "rail" }) {
  const id = useId();
  const isRail = variant === "rail";
  return (
    <section className={isRail ? "mt-8 flex w-full flex-wrap items-start gap-x-8 gap-y-4 border-t border-border-subtle pt-6" : "mt-8 w-full pt-6"} aria-labelledby={id}>
      <h2 id={id} className={isRail ? "w-28 shrink-0 text-sm font-normal leading-6 text-foreground" : "mb-4 text-base font-normal leading-6 text-foreground"}>{title}</h2>
      {isRail ? <div className="grid min-w-[min(100%,280px)] flex-1 gap-6">{children}</div> : children}
    </section>
  );
}

function PortfolioEntry({ title, detail, status, children }: { title: string; detail: string; status?: string; children?: ReactNode }) {
  return (
    <article className="grid min-w-0 gap-1.5">
      <div className={status ? "grid grid-cols-[minmax(0,1fr)_88px] items-start gap-3" : "block"}>
        <h3 className="min-w-0 text-base font-medium leading-6 text-foreground">{title}</h3>
        {status && <span className="inline-flex min-w-[76px] items-center justify-center justify-self-end whitespace-nowrap rounded-md bg-status px-1.5 py-0.5 text-xs font-medium leading-4 text-status-content">{status}</span>}
      </div>
      <p className="text-sm leading-6">{detail}</p>
      {children}
    </article>
  );
}

function CopyrightYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const updateYear = () => setYear(new Date().getFullYear());
    updateYear();
    const interval = window.setInterval(updateYear, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return <>{year}</>;
}

export default function RightColumn() {
  const { locale, t } = useLanguage();
  const { profile } = t;
  const paragraphRef = useParagraphAlignment(profile);
  return (
    <div ref={paragraphRef} className="mx-auto mt-[72px] w-full min-w-0 max-w-2xl px-6 text-base font-normal leading-6 text-muted lg:mt-[104px] lg:px-8" lang={locale}>
      <div className="relative -top-10 mb-6 flex h-8 items-center justify-between gap-4">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
      <header className="flex items-start gap-3 pb-6 sm:gap-4">
        <Image
          src="/nta.PNG"
          alt={profile.name}
          width={64}
          height={64}
          sizes="64px"
          className="h-16 w-16 shrink-0 rounded-12 border border-border-subtle object-cover shadow-avatar"
        />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-base font-normal leading-6 text-foreground">
            <span>{profile.name}</span>
          </p>
          <p className="text-base font-normal leading-6">{profile.profession}</p>
          <p className="-mt-1 text-sm font-normal leading-6 text-muted">Universitas Baiturrahmah</p>
        </div>
      </header>
      <h1 id="hero-title" className="mt-8 max-w-[38ch] text-balance text-base font-normal leading-6 text-foreground-strong">{profile.headline}</h1>
      <p className="auto-justify mt-1 text-sm font-normal leading-6">{profile.description}</p>

      <p className="mt-6 text-sm font-normal leading-6 text-muted">
        {t.contact.intro}{" "}
        <a className={contactLinkClassName} href="https://www.linkedin.com/in/sntamhrni" target="_blank" rel="noopener noreferrer">LinkedIn</a>,{" "}
        <a className={contactLinkClassName} href="https://www.instagram.com/sntamhrni/" target="_blank" rel="noopener noreferrer">Instagram</a>, {t.contact.or}{" "}
        <a className={contactLinkClassName} href="mailto:sintamaharani1803@gmail.com">Email</a>.
      </p>

      <ContentSection title={t.sections.about}>
        <WritingArticleBody content={profile.about} className="grid gap-4 text-base font-normal leading-6" paragraphClassName="auto-justify" />
      </ContentSection>

      <ContentSection title={t.sections.education} variant="rail">
        {profile.education.map(entry => (
          <PortfolioEntry key={entry.program} title={entry.program} detail={`${entry.field} · ${entry.institution}`} status={entry.status}>
            {entry.clinicalTraining && <p className="text-sm leading-6">{t.clinicalTraining}: {entry.clinicalTraining}</p>}
            {entry.period && <p className="text-[13px] leading-5">{entry.period}</p>}
            <p className="mt-1.5 text-base leading-6">{entry.description}</p>
          </PortfolioEntry>
        ))}
      </ContentSection>

      <ContentSection title={t.sections.experience} variant="rail">
        <PortfolioEntry title={profile.experience.employer} detail={profile.experience.title} status={profile.experience.employmentType}>
          <p className="text-[13px] leading-5">{profile.experience.duration}</p>
          <p className="text-sm leading-6">{profile.experience.location}</p>
        </PortfolioEntry>
      </ContentSection>

      <ContentSection title={t.sections.organization} variant="rail">
        <PortfolioEntry title={profile.organization.name} detail={profile.organization.division} status={profile.organization.status}>
          <p className="text-[13px] leading-5">{profile.organization.period}</p>
          <p className="text-sm leading-6">{profile.organization.institution}</p>
        </PortfolioEntry>
      </ContentSection>

      <ContentSection title={t.sections.skills}>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-3 p-0 lg:grid-cols-2">
          {profile.skills.map(skill => {
            const Icon = skillIcons[skill.id];
            return (
              <li className="flex min-w-0 items-start gap-2 text-[13px] font-normal leading-5 text-muted" key={skill.id}>
                <Icon size={13} strokeWidth={1.75} aria-hidden="true" focusable="false" className="mt-[3.5px] shrink-0" />
                <span className="min-w-0">{skill.label}</span>
              </li>
            );
          })}
        </ul>
      </ContentSection>

      <ContentSection title={t.connect.title}>
        <p className="text-sm leading-6">
          {t.connect.description}{" "}
          <a className={contactLinkClassName} href="mailto:sintamaharani1803@gmail.com">{t.connect.action}</a>.
        </p>
      </ContentSection>

      <footer className="mt-8 border-t border-border-subtle pt-6 text-[13px] font-normal leading-5 text-muted">
        <p>© <CopyrightYear /> Dwi Sinta Maharani</p>
      </footer>
    </div>
  );
}
