"use client";

import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import { useId, type ReactNode } from "react";
import { ClipboardList, HandHelping, MessageCircle, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";
import type { Skill } from "../content/profile";
import { useLanguage } from "./LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { WritingArticleBody } from "./writing/WritingArticleBody";
import { useParagraphAlignment } from "./useParagraphAlignment";

const entryClassName = "grid gap-0.5 rounded-xl border border-border-subtle bg-card p-4 shadow-soft";
const secondaryClassName = "text-muted";
const contactLinkClassName = "font-normal underline decoration-focus decoration-1 underline-offset-2 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus";

const skillIcons: Record<Skill["id"], LucideIcon> = {
  communication: MessageCircle,
  assistance: HandHelping,
  sterilization: ShieldCheck,
  documentation: ClipboardList,
  teamwork: UsersRound
};

function ContentSection({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section className="mt-8 w-full pt-6" aria-labelledby={id}>
      <h2 id={id} className="mb-4 text-base font-normal leading-6 text-foreground">{title}</h2>
      {children}
    </section>
  );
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

      <ContentSection title={t.sections.education}>
        <div className="grid gap-10">
          {profile.education.map(entry => (
            <article className={entryClassName} key={entry.program}>
              <p className="text-base font-normal leading-6 text-foreground">{entry.program}</p>
              <p>{entry.field} · {entry.institution}</p>
              <p className={secondaryClassName}>{entry.status}</p>
              {entry.clinicalTraining && <p className={secondaryClassName}>{t.clinicalTraining}: {entry.clinicalTraining}</p>}
              <p className="auto-justify mt-2">{entry.description}</p>
            </article>
          ))}
        </div>
      </ContentSection>

      <ContentSection title={t.sections.experience}>
        <article className={entryClassName}>
          <p className="text-foreground">{profile.experience.title}</p>
          <p>{profile.experience.location}</p>
          {profile.experience.duration && <p className={secondaryClassName}>{profile.experience.duration}</p>}
          <p className="auto-justify mt-2">{profile.experience.description}</p>
        </article>
      </ContentSection>

      <ContentSection title={t.sections.organization}>
        <article className={entryClassName}>
          <p className="text-foreground">{profile.organization.name}</p>
          <p>{profile.organization.division}</p>
          <p className={secondaryClassName}>{profile.organization.institution}</p>
        </article>
      </ContentSection>

      <ContentSection title={t.sections.skills}>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {profile.skills.map(skill => {
            const Icon = skillIcons[skill.id];
            return (
              <li className="inline-flex items-center gap-1.5 rounded-md border border-border-control bg-card px-2 py-0.5 text-sm font-normal leading-5 text-muted" key={skill.id}>
                <Icon size={14} strokeWidth={1.75} aria-hidden="true" focusable="false" className="shrink-0" />
                <span>{skill.label}</span>
              </li>
            );
          })}
        </ul>
      </ContentSection>
    </div>
  );
}
