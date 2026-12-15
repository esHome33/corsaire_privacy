import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary, type Locale } from "./dictionaries";

const otherLocale = (locale: Locale): Locale =>
  locale === "fr" ? "en" : "fr";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const other = otherLocale(lang);

  return (
    <div className="flex flex-col flex-1 bg-background font-sans text-foreground">
      <header className="border-b border-foreground/10 dark:border-foreground/15">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/applogo.png"
              alt=""
              width={48}
              height={48}
              className="shrink-0 rounded-lg"
            />
            <div className="flex flex-col">
              <span className="text-lg font-semibold tracking-tight">
                {dict.site.appName}
              </span>
              <span className="text-sm text-foreground/60">
                {dict.site.tagline}
              </span>
            </div>
          </div>
          <Link
            href={`/${other}`}
            aria-label={dict.site.switchLanguageLabel}
            className="rounded-full border border-foreground/15 px-4 py-1.5 text-sm font-medium transition-colors hover:bg-foreground/5"
          >
            {dict.site.switchLanguage}
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">
          {dict.policy.title}
        </h1>
        <p className="mt-2 text-sm text-foreground/60">
          {dict.policy.effectiveLabel} : {dict.policy.effectiveDate} —{" "}
          {dict.policy.lastUpdatedLabel} : {dict.policy.lastUpdatedDate}
        </p>
        <p className="mt-4 text-lg leading-8 text-foreground/70">
          {dict.policy.intro}
        </p>

        <nav aria-label={dict.policy.title} className="mt-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {dict.policy.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-foreground/70 underline-offset-4 hover:text-foreground hover:underline"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-12">
          {dict.policy.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-6">
              <h2 className="text-xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.blocks.map((block, index) =>
                  block.type === "p" ? (
                    <p key={index} className="leading-7 text-foreground/80">
                      {block.text}
                    </p>
                  ) : (
                    <ul
                      key={index}
                      className="list-disc space-y-1 pl-6 leading-7 text-foreground/80"
                    >
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-foreground/10 dark:border-foreground/15">
        <div className="mx-auto w-full max-w-3xl px-6 py-6">
          <p className="text-sm text-foreground/60">
            {dict.footer.noteBeforeLink}
            <a
              href={dict.footer.analyticsLinkUrl}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {dict.footer.analyticsLinkText}
            </a>
            {dict.footer.noteAfterLink}
          </p>
        </div>
      </footer>
    </div>
  );
}
