"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BrandVideo } from "./brand-video";
import { useLocale, usePageTitle } from "./locale";
import { Mark } from "./logo";
import { Marquee } from "./marquee";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";
import { ServiceGrid } from "./service-grid";
import { usePartners } from "./use-partners";
import { useSettings } from "./use-settings";
import { useWorks } from "./use-works";
import { workServiceLabels } from "@/lib/works";
import { useServices } from "./use-services";
import { VideoLightbox, type LightboxWork } from "./video-lightbox";
import { WorkCard } from "./work-card";
import { partnerFaces } from "./work-styles";
import { RichText } from "./rich-text";

export function HomePage() {
  const { t, rt } = useLocale();
  const { items: services } = useServices();
  const { items: partners } = usePartners();
  const { items: works } = useWorks();
  const { settings } = useSettings();
  usePageTitle(t.meta.title);
  const preview = works.slice(0, 3);
  const [active, setActive] = useState<LightboxWork | null>(null);

  return (
    <>
      <section className="bg-page text-page-fg">
        <div className="shell grid min-h-[calc(100svh-4rem)] items-center gap-8 py-10 sm:min-h-[calc(100svh-4.5rem)] sm:gap-12 sm:py-12 lg:grid-cols-[1.12fr_0.88fr] lg:py-16">
          <Reveal>
            <SectionLabel>Motion</SectionLabel>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.35rem,6.2vw,5.5rem)] font-bold leading-[0.94] tracking-tight">
              <RichText html={rt.hero.title} />
            </h1>
            <div className="mt-6 h-0.5 w-24 bg-page-fg" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
              <RichText html={rt.hero.lead} />
            </p>
            <p className="mt-6 font-display text-sm tracking-[0.22em] text-brand">
              <RichText html={rt.hero.tagline} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg"
              >
                <RichText html={rt.cta.services} />
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-line px-6 py-3 text-sm font-medium"
              >
                <RichText html={rt.cta.contact} />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative">
              <div className="overflow-hidden rounded-[1.8rem] border border-line bg-panel">
                <BrandVideo
                  src={settings.heroVideoUrl}
                  className="aspect-video w-full object-contain"
                />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/mark.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-5 hidden h-14 w-16 object-contain md:block"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      <section className="bg-panel text-panel-fg">
        <div className="shell grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[1.4fr_0.6fr]">
          <Reveal>
            <SectionLabel tone="brand">
              <RichText html={rt.who.label} />
            </SectionLabel>
            <p className="mt-6 text-[clamp(1.45rem,2.6vw,2.35rem)] font-medium leading-snug">
              <RichText html={rt.who.body} />
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:justify-self-end">
            {settings.whoImageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.whoImageUrl}
                alt=""
                className="h-auto max-h-72 w-auto max-w-full rounded-[1.5rem] object-contain sm:max-h-96 lg:max-w-md"
              />
            ) : (
              <Mark className="h-28 w-32 text-brand sm:h-36 sm:w-40" />
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-page text-page-fg">
        <div className="shell py-20 md:py-28">
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col rounded-[1.8rem] bg-card p-6 text-card-fg sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-bold text-brand sm:text-3xl">
                    <RichText html={rt.mission.label} />
                  </h2>
                  <TargetIcon />
                </div>
                <p className="mt-6 text-lg leading-relaxed">
                  <RichText html={rt.mission.body} />
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="flex h-full flex-col rounded-[1.8rem] bg-card p-6 text-card-fg sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-bold text-brand sm:text-3xl">
                    <RichText html={rt.vision.label} />
                  </h2>
                  <BulbIcon />
                </div>
                <p className="mt-6 text-lg leading-relaxed">
                  <RichText html={rt.vision.body} />
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-page pb-20 text-page-fg md:pb-28">
        <div
          aria-hidden
          className="bg-accent/10 pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full blur-3xl"
        />
        <div className="shell relative">
          <Reveal className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>
                <RichText html={rt.services.label} />
              </SectionLabel>
              <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[0.98]">
                <RichText html={rt.services.title} />
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted">
                <RichText html={rt.services.lead} />
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-transform hover:scale-[1.02]"
            >
              <RichText html={rt.cta.services} />
              <ArrowRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            </Link>
          </Reveal>
          <ServiceGrid items={services} />
        </div>
      </section>

      <section className="bg-panel text-panel-fg">
        <div className="shell py-20 md:py-28">
          <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel tone="brand">
                <RichText html={rt.works.label} />
              </SectionLabel>
              <h2 className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[0.98]">
                <RichText html={rt.works.title} />
              </h2>
            </div>
            <Link
              href="/works"
              className="inline-flex w-fit items-center gap-2 self-start rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-accent-fg transition-transform hover:scale-[1.02]"
            >
              <RichText html={rt.cta.works} />
              <ArrowRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            </Link>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {preview.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <WorkCard
                  item={item}
                  serviceName={workServiceLabels(item, services)}
                  playLabel={t.works.play}
                  openLabel={t.works.open}
                  onOpen={setActive}
                  showSummary={false}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-band text-band-fg">
        <div className="shell grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <Reveal>
            <SectionLabel tone="band">
              <RichText html={rt.reel.label} />
            </SectionLabel>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[0.98]">
              <RichText html={rt.reel.title} />
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed opacity-85">
              <RichText html={rt.reel.body} />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[1.8rem] bg-page">
              <BrandVideo
                src={settings.reelVideoUrl}
                className="aspect-video w-full object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-page text-page-fg">
        <div className="shell py-16 md:py-24">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <SectionLabel>
              <RichText html={rt.partners.label} />
            </SectionLabel>
            <Link
              href="/partners"
              className="border-accent/50 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-fg sm:text-sm"
            >
              <RichText html={rt.cta.partners} />
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {partners.slice(0, 4).map((partner) => {
              const face = {
                bg:
                  partner.colorBg ?? partnerFaces[partner.id]?.bg ?? "#141414",
                fg:
                  partner.colorFg ?? partnerFaces[partner.id]?.fg ?? "#FFFFFF",
              };
              return (
                <Link
                  key={partner.id}
                  href={`/partners/${partner.id}`}
                  aria-label={`${t.partners.open}: ${partner.name}`}
                  className="group flex aspect-[1.7/1] flex-col justify-between rounded-2xl p-4 transition-transform duration-300 hover:scale-[1.02]"
                  style={{ background: face.bg, color: face.fg }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                    {partner.role}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <p className="truncate text-sm font-bold">{partner.name}</p>
                    <Mark className="h-10 w-12 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-page text-page-fg">
        <div className="shell py-20 md:py-28">
          <Reveal>
            <h2 className="max-w-3xl text-[clamp(2.1rem,5vw,4.4rem)] font-bold leading-[0.96]">
              <RichText html={rt.ctaBand.title} />
            </h2>
            <p className="mt-5 max-w-xl text-lg text-fg-muted">
              <RichText html={rt.ctaBand.body} />
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-fg"
            >
              <RichText html={rt.cta.contact} />
            </Link>
          </Reveal>
        </div>
      </section>

      <VideoLightbox
        work={active}
        onClose={() => setActive(null)}
        closeLabel={t.works.closePlayer}
      />
    </>
  );
}

function TargetIcon() {
  return (
    <svg
      viewBox="0 0 72 72"
      className="h-16 w-16 shrink-0 text-card-fg"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="36"
        r="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        opacity="0.85"
      />
      <circle
        cx="32"
        cy="36"
        r="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        opacity="0.85"
      />
      <circle cx="32" cy="36" r="4.5" fill="var(--accent)" />
      <path
        d="M44 24 L62 8"
        stroke="currentColor"
        strokeWidth="2.25"
        opacity="0.85"
      />
      <path
        d="M52 8 H62 V18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        opacity="0.85"
      />
    </svg>
  );
}

function BulbIcon() {
  return (
    <svg
      viewBox="0 0 72 72"
      className="h-16 w-16 shrink-0 text-card-fg"
      aria-hidden="true"
    >
      <path
        d="M36 10c-10 0-18 8-18 18 0 7 4 12 8 15v5h20v-5c4-3 8-8 8-15 0-10-8-18-18-18z"
        fill="var(--accent)"
      />
      <path
        d="M30 52h12M32 58h8"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M36 4v4M16 18l3 3M56 18l-3 3M12 34h5M55 34h5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
