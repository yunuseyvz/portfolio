import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { SectionHeading } from "../components/section-heading";
import { ResumeList } from "../components/sections/resume/resume-list";
import { DATA } from "../data/resume";

const heroLink =
  "inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground";

export default function Page() {
  const socials = Object.values(DATA.contact.social);

  return (
    <main className="flex flex-col space-y-16 pb-8">
      {/* Hero */}
      <section className="pt-8 sm:pt-14">
        <div className="size-16 overflow-hidden rounded-full">
          <Image
            src={DATA.avatarUrl}
            alt={`Portrait of ${DATA.name}`}
            width={96}
            height={96}
            quality={75}
            loading="eager"
            className="origin-[59%_38%] scale-150"
          />
        </div>
        <h1 className="mt-6 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          {DATA.name}
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
          {DATA.summary}
        </p>

        <div className="mt-4 flex gap-x-6">
          <a href={`mailto:${DATA.contact.email}`} className={heroLink}>
            Email
          </a>
          {socials.map((social) => (
            <Link
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={heroLink}
            >
              {social.name}
            </Link>
          ))}
        </div>
      </section>

      <section id="work">
        <SectionHeading title="Experience" />
        <ResumeList
          initialCount={2}
          items={DATA.work.map(({ company, title, href, logoUrl, period, description }) => ({
            title: company,
            subtitle: title,
            href,
            logoUrl,
            period,
            description,
          }))}
        />
      </section>

      <section id="freelance">
        <SectionHeading title="Freelance" />
        <ResumeList
          items={DATA.freelance.map(({ company, title, href, logoUrl, period }) => ({
            title: company,
            subtitle: title,
            href,
            logoUrl,
            period,
          }))}
        />
      </section>

      <section id="education">
        <SectionHeading title="Education" />
        <ResumeList
          items={DATA.education.map(
            ({ school, degree, href, logoUrl, period, description, thesis }) => ({
              title: school,
              subtitle: degree,
              href,
              logoUrl,
              period,
              description,
              thesis,
            })
          )}
        />
      </section>

      <div className="text-center">
        <a
          href="/cv"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
        >
          <FileText className="size-4" aria-hidden />
          View CV
        </a>
      </div>
    </main>
  );
}
