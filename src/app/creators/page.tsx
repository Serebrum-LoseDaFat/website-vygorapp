import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { SendDraftButton } from "@/components/SendDraftButton";
import { ApplyButton } from "@/components/ApplyButton";
import { PhoneFrame } from "@/components/PhoneFrame";
import { CreatorNav } from "@/components/CreatorNav";
import { OpenDetailsFromHash } from "@/components/OpenDetailsFromHash";
import { Check, Close, Plus, Sparkle, InstagramColor, TiktokColor } from "@/components/Icons";
import {
  creatorsIntro,
  creatorBenefits,
  creatorProduct,
  creatorContentGuide,
  creatorBestPractices,
  creatorVideoGuide,
  creatorCompliance,
  creatorSegments,
  creatorContact,
  creatorOnboarding,
} from "@/content/creators";
import { supportEmail as partnersEmail, siteUrl, links } from "@/lib/config";

/**
 * The creator program page.
 *
 * Its own route rather than a homepage section. The homepage is written for a
 * consumer deciding whether to download; this is written for a creator deciding
 * what they may say on camera. Two thousand words of compliance rules in the
 * middle of a conversion page would serve neither.
 *
 * Order is deliberate and is a compliance decision, not a design one: offer,
 * then product, then craft, then the rules, and only then the per-niche angles.
 * A creator who skims to their own segment has still scrolled past the
 * prohibited list on the way.
 *
 * DISCLOSURE PATTERN: the product and craft sections show a title and a single
 * line, and hold their paragraph behind a native <details>. Sixteen paragraphs
 * open at once was the single biggest reason the page read as a wall of text.
 * <details>/<summary> is used rather than a click handler on a div because the
 * accessibility guidance is explicit that a disclosure needs a real control
 * with real expanded state — this gets that, plus keyboard operation, in-page
 * find, and correct behaviour with JavaScript disabled, for free.
 */

// The root layout applies a "%s — Vygor" template, so this must NOT carry its
// own suffix or the tab reads "Creator program — Vygor — Vygor".
const title = "Creator program";
const description =
  "Brief for creators working with Vygor: how the app works, what makes short-form content land, the disclosure and claim rules every post must follow, and content angles by niche.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/creators` },
  openGraph: { title, description, url: `${siteUrl}/creators`, type: "article" },
};

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-cyan-700">
      {children}
    </p>
  );
}

/** The shared open/close affordance on every disclosure card. */
function Chevron() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-700
                 ring-1 ring-line transition-transform duration-300 ease-[var(--ease-out-soft)]
                 group-open:rotate-45 motion-reduce:transition-none"
    >
      <Plus size={15} />
    </span>
  );
}

export default function CreatorsPage() {
  const mailto = `mailto:${partnersEmail}?subject=${encodeURIComponent("Vygor creator submission")}`;
  // The Apply email also carries a short template, so applicants know what to send.
  const applyMailto = `mailto:${partnersEmail}?subject=${encodeURIComponent("Vygor creator submission")}&body=${encodeURIComponent(creatorsIntro.applyBody)}`;
  const helpMailto = `mailto:${partnersEmail}?subject=${encodeURIComponent("Help with my brand TikTok account")}`;
  const accessMailto = `mailto:${partnersEmail}?subject=${encodeURIComponent(creatorOnboarding.appAccess.emailSubject)}&body=${encodeURIComponent(creatorOnboarding.appAccess.emailBody)}`;
  // Same split the homepage hero uses: everything before the accent renders
  // plain, the accent itself takes the brand gradient.
  const heroLead = creatorsIntro.title.slice(0, creatorsIntro.title.lastIndexOf(creatorsIntro.accent));

  return (
    <>
      {/* The site header is fixed, so it takes up no space in the flow. This
          spacer gives it some, so the rail below starts under it. */}
      <div aria-hidden="true" className="h-18" />

      {/* Rail beside the content on large screens; below lg CreatorNav renders
          a sticky trigger instead and this is a plain stack.

          NO items-start here. That sizes the aside to its own content, and a
          sticky child can only stick inside its parent's box — the rail scrolled
          away for good about 500px down the page. Letting the aside stretch to
          the row height is what keeps it pinned the whole way, and it also runs
          the rail's background down the full left edge instead of stopping in
          mid-air beside the navy section.

          min-w-0 stops the content column being widened by anything inside it
          that overflows. */}
      <div className="lg:flex">
        <CreatorNav />
        <OpenDetailsFromHash />
        <div className="min-w-0 flex-1">

      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden bg-tint pb-16 pt-14 sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_156_228/0.16),transparent)]" />
          <div className="absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgb(132_192_84/0.12),transparent)]" />
        </div>

        <div className="shell">
          <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
            <Reveal>
              <div>
                <SectionKicker>{creatorsIntro.kicker}</SectionKicker>
                <h1 className="mt-3 text-[length:var(--text-h1)] text-ink">
                  {heroLead}
                  <span className="brand-text-gradient">{creatorsIntro.accent}</span>
                </h1>
                <p className="mt-6 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                  {creatorsIntro.lead}
                </p>
                <p className="mt-4 text-[0.95rem] font-medium text-ink-3">{creatorsIntro.price}</p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <ApplyButton href={applyMailto} />
                  {/* Out to the consumer site, not to "/" — a creator wants to
                      see what their own audience will land on. */}
                  <ButtonLink href={siteUrl} variant="secondary" size="lg" external withArrow>
                    Visit vygor.app
                  </ButtonLink>
                </div>
                <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-ink-3">{creatorsIntro.applyHint}</p>
              </div>
            </Reveal>

            {/* Same arrangement as the homepage hero (HeroPhones): one larger phone in
              front, a smaller one set back, lower and lightly overlapped, both
              drifting vertically only. Front: Premium, the paid tools a creator
              earns from, marked by the PREMIUM badge in its own artwork. Behind:
              the free AI Macro Tracker, so the pair reads "start free, upgrade". The images are transparent cut-outs (phone, pop-out cards
              and soft shadows) in public/creators; to swap one, upload under a NEW
              file name, because images are cached for a year.

              The Premium phone starts at about 95% of the Macro Tracker image's
              width, so the full "FREE AI CALORIE & MACRO COUNTER" ribbon stays
              visible. Sizes step down at lg (two columns beside the rail, narrow)
              and back up at xl and 91.25rem, so the pair always fits its column.

              On screens 1460px and wider the pair grows about 15% to use the
              column; narrower screens keep the sizes that already fit. The
              breakpoint is written in rem (91.25rem) like Tailwind's own: a px
              value sorts before lg: and never applies. */}
            <Reveal delay={120} y={24}>
              <div className="relative flex justify-center pb-14 pl-[9rem] sm:pl-[11.5rem] lg:pb-20 lg:pl-[8.25rem] xl:pl-[11.75rem] min-[91.25rem]:pl-[13.75rem]">
                <div className="relative">
                  {/* Free AI Macro Tracker: behind, smaller, lower. */}
                  <div
                    className="float-slow absolute bottom-[-6%] left-[-9rem] z-0 sm:bottom-[-7%] sm:left-[-11.5rem] lg:bottom-[-9%] lg:left-[-8.25rem] xl:left-[-11.75rem] min-[91.25rem]:left-[-13.75rem]"
                    style={{ "--tilt": "0deg", "--drift": "13px", "--float-duration": "11s", "--float-delay": "-3.5s" } as React.CSSProperties}
                  >
                    <Image
                      src="/creators/creator-hero-macros-background%20removed.png"
                      alt="Vygor AI Macro Tracker, free: log a meal from a photo, the gallery, a barcode or by typing it"
                      width={1290}
                      height={2252}
                      sizes="(max-width: 640px) 152px, (max-width: 1024px) 192px, (max-width: 1280px) 140px, (max-width: 1460px) 196px, 232px"
                      className="h-auto w-[9.5rem] sm:w-[12rem] lg:w-[8.75rem] xl:w-[12.25rem] min-[91.25rem]:w-[14.5rem]"
                    />
                  </div>

                  {/* Premium (meal plans, AI recipes, exercise plans): in front and dominant. */}
                  <div
                    className="float-slow relative z-10"
                    style={{ "--tilt": "0deg", "--drift": "10px", "--float-duration": "9s", "--float-delay": "0s" } as React.CSSProperties}
                  >
                    <Image
                      src="/creators/creator-hero-PREMIUM.png"
                      alt="Vygor Premium: AI meal plans with daily macros, AI recipes and exercise plans"
                      width={1290}
                      height={2476}
                      priority
                      sizes="(max-width: 640px) 196px, (max-width: 1024px) 248px, (max-width: 1280px) 180px, (max-width: 1460px) 252px, 304px"
                      className="h-auto w-[12.25rem] sm:w-[15.5rem] lg:w-[11.25rem] xl:w-[15.75rem] min-[91.25rem]:w-[19rem]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- what you get ---------------- */}
      <section id="what-you-get" aria-labelledby="benefits-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-white py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>{creatorBenefits.kicker}</SectionKicker>
              <h2 id="benefits-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorBenefits.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                {creatorBenefits.lead}
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {[
                ...creatorBenefits.items,
                ...(creatorBenefits.commercial ? [creatorBenefits.commercial] : []),
              ].map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl bg-tint p-6 ring-1 ring-line transition-shadow duration-200 hover:shadow-sm"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-white text-cyan-700 ring-1 ring-line">
                    <Sparkle size={16} />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{item.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Who should apply. Same check-mark treatment as the draft checklist in Contact. */}
          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl bg-tint p-6 ring-1 ring-line sm:p-7">
              <h3 className="font-semibold text-ink">{creatorBenefits.fit.title}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {creatorBenefits.fit.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-deep">
                      <Check size={12} />
                    </span>
                    <span className="text-[0.95rem] leading-relaxed text-ink-2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- the product ---------------- */}
      <section id="product" aria-labelledby="product-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-tint py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>The product</SectionKicker>
              <h2 id="product-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorProduct.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                {creatorProduct.lead}
              </p>
            </div>
          </Reveal>

          {/* Each card previews the tool it names. The phone is a complete
              screen that bleeds off the bottom of its window — never a region
              cut out of a screenshot and floated back over it. */}
          <Reveal delay={80}>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {creatorProduct.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow duration-200 hover:shadow-soft"
                >
                  <div className="relative h-52 overflow-hidden bg-[linear-gradient(160deg,var(--color-mist),var(--color-cyan-100))]">
                    {/* Image sits outside the summary so its description is not
                        read out as part of the button's name.

                        Every card uses the same offset, deliberately. Sliding
                        individual phones up to reach content buried lower in a
                        screen cut off the top of the device and made those cards
                        look misaligned next to the rest; the fix belongs in the
                        source screenshot, not in the framing. */}
                    <div className="absolute left-1/2 top-7 -translate-x-1/2">
                      <PhoneFrame id={tool.screen} width={148} proportional />
                    </div>
                  </div>

                  <details className="group faq-item">
                    <summary
                      className="flex cursor-pointer list-none items-start justify-between gap-4 p-5
                                 text-left transition-colors duration-200 hover:text-cyan-700
                                 [&::-webkit-details-marker]:hidden"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink">{tool.name}</span>
                        <span className="mt-1 block text-[0.9rem] leading-snug text-ink-2">
                          {tool.tagline}
                        </span>
                      </span>
                      <Chevron />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[0.92rem] leading-relaxed text-ink-2">{tool.body}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- content guide ---------------- */}
      {/* One section groups everything a creator needs to make a video: Best
          practices, Segments, Video guide and Compliance, each with its own link
          (/creators#best-practices, #segments, #video-guide, #compliance). */}
      <section id="content-guide" aria-labelledby="content-guide-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-tint pb-14 pt-20 sm:pt-24">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>{creatorContentGuide.kicker}</SectionKicker>
              <h2 id="content-guide-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorContentGuide.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">{creatorContentGuide.lead}</p>
            </div>
            <ol className="mt-8 flex flex-wrap gap-3">
              {[
                ["#best-practices", "Best practices"],
                ["#segments", "Segments"],
                ["#video-guide", "Video guide"],
                ["#compliance", "Compliance"],
              ].map(([href, label], i) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.92rem] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-mist hover:text-cyan-700"
                  >
                    <span className="text-[0.75rem] tabular-nums text-cyan-700">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ---------------- best practices ---------------- */}
      <section id="best-practices" aria-labelledby="best-practices-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-white py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>{creatorBestPractices.kicker}</SectionKicker>
              <h2 id="best-practices-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorBestPractices.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">{creatorBestPractices.lead}</p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <h3 className="mt-12 font-semibold text-ink">{creatorBestPractices.glanceTitle}</h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {creatorBestPractices.glance.map((g) => (
                <div key={g.label} className="rounded-2xl bg-tint p-5 ring-1 ring-line">
                  <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-cyan-700">{g.label}</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-2">{g.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={60}>
            <h3 className="mt-12 font-semibold text-ink">{creatorBestPractices.beatsTitle}</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {creatorBestPractices.beats.map((b, i) => (
                <li
                  key={b.name}
                  className={["rounded-2xl p-4 ring-1", b.name === "Demo" ? "bg-mist ring-cyan-600/40" : "bg-white ring-line"].join(" ")}
                >
                  <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-cyan-700">
                    {i + 1} · {b.time}
                  </span>
                  <span className="mt-1 block font-semibold text-ink">{b.name}</span>
                  <span className="mt-1 block text-[0.9rem] leading-snug text-ink-2">{b.what}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[0.9rem] text-ink-3">{creatorBestPractices.beatsNote}</p>
          </Reveal>


          <Reveal delay={60}>
            <h3 className="mt-12 font-semibold text-ink">{creatorBestPractices.mustHavesTitle}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{creatorBestPractices.mustHavesLead}</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
              {creatorBestPractices.mustHaves.map((m, i) => (
                <li key={m.title} className="flex items-start gap-3 rounded-2xl bg-tint p-5 ring-1 ring-line">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-[0.85rem] font-bold text-deep">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{m.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-2">
                      {m.body}
                      {m.link ? (
                        <>
                          {" "}
                          <a
                            href={m.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-cyan-700 underline decoration-cyan-700/30 underline-offset-4 hover:decoration-cyan-700"
                          >
                            {m.link.label}
                          </a>
                        </>
                      ) : null}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="mt-12 divide-y divide-line border-y border-line">
            <details id="caption" className="group faq-item scroll-mt-24">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden">
                <span className="text-[1.02rem] font-semibold leading-snug text-ink">{creatorBestPractices.captionTitle}</span>
                <Chevron />
              </summary>
              <div className="pb-8">
                <p className="text-[0.95rem] leading-relaxed text-ink-2">{creatorBestPractices.captionLead}</p>
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl bg-tint p-5 ring-1 ring-line">
                    <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-cyan-700">Caption</p>
                    <p className="mt-2 whitespace-pre-line text-[0.95rem] leading-relaxed text-ink">{creatorBestPractices.caption}</p>
                  </div>
                  <div className="rounded-2xl bg-tint p-5 ring-1 ring-line">
                    <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-cyan-700">Pinned comment</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink">{creatorBestPractices.pinned}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
                  {creatorBestPractices.captionNotes.map((n) => (
                    <li key={n.strong}>
                      <span className="font-semibold text-ink">{n.strong}</span> {n.rest}
                    </li>
                  ))}
                </ul>
              </div>
            </details>

            <details id="filming-tips" className="group faq-item scroll-mt-24">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden">
                <span className="text-[1.02rem] font-semibold leading-snug text-ink">{creatorBestPractices.filmingTitle}</span>
                <Chevron />
              </summary>
              <div className="pb-8">
                <ul className="max-w-3xl space-y-2.5 text-[0.95rem] leading-relaxed text-ink-2">
                  {creatorBestPractices.filming.map((t) => (
                    <li key={t.strong} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-cyan-600" />
                      <span>
                        <span className="font-semibold text-ink">{t.strong}</span> {t.rest}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-6 rounded-2xl bg-tint p-6 sm:grid-cols-2">
                  <div>
                    <h4 className="flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-leaf-500 text-deep">
                        <Check size={12} />
                      </span>
                      Do
                    </h4>
                    <ul className="mt-3 space-y-2 text-[0.93rem] leading-relaxed text-ink-2">
                      {creatorBestPractices.dos.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-ink-3/20 text-ink-2">
                        <Close size={11} />
                      </span>
                      {"Don’t"}
                    </h4>
                    <ul className="mt-3 space-y-2 text-[0.93rem] leading-relaxed text-ink-2">
                      {creatorBestPractices.donts.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ---------------- segments ---------------- */}
      <section id="segments" aria-labelledby="segments-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-white py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <SectionKicker>Segments</SectionKicker>
              <h2 id="segments-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                Find your niche.
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                Angles, hooks and formats written for each audience. The compliance rules below
                apply to all of them.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-12 max-w-3xl divide-y divide-line border-y border-line">
            {creatorSegments.map((seg, i) => (
              <Reveal key={seg.id} delay={Math.min(i * 50, 200)}>
                <details id={seg.id} className="group faq-item scroll-mt-24">
                  <summary
                    className="flex cursor-pointer list-none items-center justify-between gap-6 py-5
                               text-left font-semibold text-ink transition-colors duration-200
                               hover:text-cyan-700 [&::-webkit-details-marker]:hidden"
                  >
                    <span className="text-[1.02rem] leading-snug">{seg.name}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full
                                 bg-mist text-cyan-700 ring-1 ring-line transition-transform
                                 duration-300 ease-[var(--ease-out-soft)] group-open:rotate-45
                                 motion-reduce:transition-none"
                    >
                      <Plus size={17} />
                    </span>
                  </summary>

                  <div className="pb-8">
                    <p className="max-w-2xl leading-relaxed text-ink-2">{seg.summary}</p>

                    <div className="mt-7 grid gap-7 sm:grid-cols-2">
                      <div>
                        <h4 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-3">
                          Hooks
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {seg.hooks.map((h) => (
                            <li
                              key={h}
                              className="border-l-2 border-cyan-500/40 pl-3.5 text-[0.95rem] leading-relaxed text-ink-2"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-3">
                          Formats
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {seg.formats.map((f) => (
                            <li
                              key={f}
                              className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-2"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-ink-3/45"
                              />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 grid gap-6 rounded-2xl bg-tint p-6 sm:grid-cols-2">
                      <div>
                        <h4 className="flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
                          <span className="inline-flex size-5 items-center justify-center rounded-full bg-leaf-500 text-deep">
                            <Check size={12} />
                          </span>
                          Do
                        </h4>
                        <ul className="mt-3 space-y-2 text-[0.93rem] leading-relaxed text-ink-2">
                          {seg.dos.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
                          <span className="inline-flex size-5 items-center justify-center rounded-full bg-ink-3/20 text-ink-2">
                            <Close size={11} />
                          </span>
                          Do not
                        </h4>
                        <ul className="mt-3 space-y-2 text-[0.93rem] leading-relaxed text-ink-2">
                          {seg.donts.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- video guide ---------------- */}
      {/* Two parts: How-to videos (#how-to), then Video ideas (#video-ideas) with one
          block per feature (#smart-goals, #macro-tracker). A guide's "campaign" tag
          marks a time-limited campaign idea. Videos load from youtube-nocookie.com. */}
      <section id="video-guide" aria-labelledby="video-guide-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-tint py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>{creatorVideoGuide.kicker}</SectionKicker>
              <h2 id="video-guide-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorVideoGuide.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">{creatorVideoGuide.lead}</p>
            </div>
          </Reveal>

          {/* Part 1: how-to videos */}
          <div id={creatorVideoGuide.howTo.id} className="mt-14 scroll-mt-24">
            <h3 className="flex items-center gap-3 text-[1.5rem] font-bold leading-snug text-ink">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-deep text-[0.9rem] text-white">1</span>
              {creatorVideoGuide.howTo.title}
            </h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">{creatorVideoGuide.howTo.lead}</p>
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
              {creatorVideoGuide.guides.map((g) => (
                <article
                  key={g.id}
                  id={`${g.id}-video`}
                  aria-labelledby={`${g.id}-video-heading`}
                  className="scroll-mt-24 rounded-3xl bg-white p-5 ring-1 ring-line sm:p-6"
                >
                  <h4 id={`${g.id}-video-heading`} className="text-[1.15rem] font-bold text-ink">
                    {g.name}: <span className="font-semibold text-ink-2">{g.video.heading}</span>
                  </h4>
                  <div className="mt-4 overflow-hidden rounded-2xl bg-ink ring-1 ring-line">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${g.video.youtubeId}?rel=0`}
                      title={g.video.title}
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="block aspect-video w-full"
                    />
                  </div>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">
                    {g.video.note}{" "}
                    <a
                      href={g.video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-cyan-700 underline decoration-cyan-700/30 underline-offset-4 hover:decoration-cyan-700"
                    >
                      Watch on YouTube
                    </a>
                  </p>
                  <p className="mt-4 rounded-xl border-l-4 border-cyan-600 bg-mist p-4 text-[0.92rem] leading-relaxed text-ink-2">
                    <span className="font-semibold text-ink">{g.path.strong}</span> {g.path.rest}
                  </p>
                  {g.ways ? (
                    <details className="group faq-item mt-4 border-t border-line">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden">
                        <span className="font-semibold text-ink">{g.ways.title}</span>
                        <Chevron />
                      </summary>
                      <ul className="space-y-3 pb-4">
                        {g.ways.rows.map((w) => (
                          <li key={w.way} className="rounded-2xl bg-tint p-4 ring-1 ring-line">
                            <p className="font-semibold text-ink">{w.way}</p>
                            <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-2">
                              <span className="font-semibold text-ink">Use it when:</span> {w.when}
                            </p>
                            <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-2">
                              <span className="font-semibold text-ink">Good to film with:</span> {w.film}
                            </p>
                            <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-2">
                              <span className="font-semibold text-ink">Tip:</span> {w.tip}
                            </p>
                          </li>
                        ))}
                      </ul>
                      <p className="pb-4 text-[0.92rem] font-medium leading-relaxed text-ink-2">{g.ways.rule}</p>
                    </details>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          {/* Part 2: video ideas */}
          <div id={creatorVideoGuide.ideasPart.id} className="mt-16 scroll-mt-24">
            <h3 className="flex items-center gap-3 text-[1.5rem] font-bold leading-snug text-ink">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-deep text-[0.9rem] text-white">2</span>
              {creatorVideoGuide.ideasPart.title}
            </h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">{creatorVideoGuide.ideasPart.lead}</p>
            <div className="mt-5 max-w-3xl rounded-xl border-l-4 border-leaf-500 bg-white p-4 ring-1 ring-line">
              <p className="font-semibold text-ink">{creatorVideoGuide.ideasPart.creative.title}</p>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-2">{creatorVideoGuide.ideasPart.creative.body}</p>
            </div>

            {creatorVideoGuide.guides.map((g) => (
              <article
                key={g.id}
                id={g.id}
                aria-labelledby={`${g.id}-heading`}
                className="mt-8 scroll-mt-24 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h4 id={`${g.id}-heading`} className="text-[1.35rem] font-bold leading-snug text-ink">
                    {g.name}
                  </h4>
                  {g.campaign ? (
                    <span className="rounded-full bg-leaf-500 px-3 py-1 text-[0.75rem] font-bold text-deep">{g.campaign}</span>
                  ) : null}
                </div>
                <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">
                  {g.intro}{" "}
                  <a href={`#${g.id}-video`} className="font-semibold text-cyan-700 underline decoration-cyan-700/30 underline-offset-4 hover:decoration-cyan-700">
                    Watch the how-to
                  </a>
                </p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.ideas.map((idea) => (
                    <li key={idea.name} className="flex flex-col rounded-2xl bg-tint p-5 ring-1 ring-line">
                      <span className="font-semibold text-ink">{idea.name}</span>
                      <span className="mt-2 text-[0.95rem] font-medium italic leading-snug text-cyan-700">{idea.hook}</span>
                      <span className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">{idea.show}</span>
                      <span className="mt-3 text-[0.85rem] text-ink-3">Best for: {idea.bestFor}</span>
                    </li>
                  ))}
                </ul>

                <details id={`${g.id}-script`} className="group faq-item mt-8 scroll-mt-24 border-t border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink">Sample script</span>
                      <span className="mt-1 block text-[0.9rem] leading-snug text-ink-2">{g.script.lead}</span>
                    </span>
                    <Chevron />
                  </summary>
                  <ol className="space-y-3 pb-6">
                    {g.script.rows.map((r) => (
                      <li key={r.beat} className="rounded-2xl bg-tint p-4 ring-1 ring-line">
                        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-cyan-700">
                          {r.beat} · {r.time}
                        </p>
                        <dl className="mt-2 grid gap-2 text-[0.92rem] leading-relaxed sm:grid-cols-3 sm:gap-4">
                          <div>
                            <dt className="font-semibold text-ink">Viewers see</dt>
                            <dd className="text-ink-2">{r.see}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-ink">On-screen text</dt>
                            <dd className="text-ink-2">{r.text}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-ink">You say</dt>
                            <dd className="text-ink-2">{r.say}</dd>
                          </div>
                        </dl>
                      </li>
                    ))}
                  </ol>
                  {g.script.note ? <p className="pb-6 text-[0.9rem] leading-relaxed text-ink-3">{g.script.note}</p> : null}
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- compliance ---------------- */}
      {/* On the deep bed so it reads as the serious part of the page rather than
          one more card grid. This is the section with legal consequences, and it
          is the one section that does NOT hide its content behind a click. */}
      <section
        id="compliance"
        aria-labelledby="compliance-heading"
        className="grain scroll-mt-[2.25rem] lg:scroll-mt-0 bg-deep py-20 text-white sm:py-24"
      >
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-aqua-300">
                Compliance
              </p>
              <h2 id="compliance-heading" className="mt-3 text-[length:var(--text-h2)]">
                {creatorCompliance.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-white/75">
                {creatorCompliance.lead}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="h-full rounded-2xl bg-white/6 p-7 ring-1 ring-white/12">
                <h3 className="flex items-center gap-2.5 font-semibold">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-leaf-500 text-deep">
                    <Check size={14} />
                  </span>
                  Required on every post
                </h3>
                <ul className="mt-5 space-y-3">
                  {creatorCompliance.required.map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-[0.95rem] leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-leaf-500"
                      />
                      <span className="text-white/85">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-2xl bg-white/6 p-7 ring-1 ring-white/12">
                <h3 className="flex items-center gap-2.5 font-semibold">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-white/20 text-white">
                    <Close size={13} />
                  </span>
                  Never allowed
                </h3>
                <ul className="mt-5 space-y-3">
                  {creatorCompliance.prohibited.map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-[0.95rem] leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-white/45"
                      />
                      <span className="text-white/85">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <p className="mt-8 max-w-3xl text-[0.95rem] leading-relaxed text-white/70">
              {creatorCompliance.approval}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- onboarding ---------------- */}
      {/* Web version of the brand TikTok account guide, with the PDF one click away.
          Shared as /creators#onboarding (#account-setup also works). The long parts sit behind
          <details>, like the rest of the page, so the section scans at a glance. */}
      <section
        id="onboarding"
        aria-labelledby="onboarding-heading"
        className="relative scroll-mt-[2.25rem] lg:scroll-mt-0 bg-white py-20 sm:py-24"
      >
        {/* Keeps the older /creators#account-setup link working. */}
        <span id="account-setup" aria-hidden="true" className="absolute top-0 scroll-mt-[2.25rem] lg:scroll-mt-0" />
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>{creatorOnboarding.kicker}</SectionKicker>
              <h2 id="onboarding-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorOnboarding.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                {creatorOnboarding.lead}
              </p>
            </div>
          </Reveal>

          {/* Step 1: full app access. Creators sign up, then send us the email they used
              (ideally an Apple private relay address); we switch Premium on from our side. */}
          <Reveal delay={60}>
            <div id="app-access" className="mt-10 scroll-mt-24 rounded-2xl bg-tint p-6 ring-1 ring-line sm:p-8">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-cyan-700">
                {creatorOnboarding.appAccess.label}
              </p>
              <h3 className="mt-2 text-[1.35rem] font-bold leading-snug text-ink">{creatorOnboarding.appAccess.title}</h3>
              <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{creatorOnboarding.appAccess.intro}</p>
              <ol className="mt-4 max-w-3xl list-decimal space-y-2.5 pl-5 text-[0.95rem] leading-relaxed text-ink-2 marker:font-semibold marker:text-cyan-700">
                {creatorOnboarding.appAccess.steps.map((s) => (
                  <li key={s.title}>
                    <span className="font-semibold text-ink">{s.title}</span> {s.body}
                  </li>
                ))}
              </ol>
              <div className="mt-4 max-w-3xl rounded-xl border-l-4 border-cyan-600 bg-white p-4">
                <p className="font-semibold text-ink">{creatorOnboarding.appAccess.relay.title}</p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[0.95rem] leading-relaxed text-ink-2 marker:font-semibold marker:text-cyan-700">
                  {creatorOnboarding.appAccess.relay.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ButtonLink href={accessMailto} variant="primary" size="md" withArrow>
                  {creatorOnboarding.appAccess.cta}
                </ButtonLink>
                <ButtonLink href={links.appStore} external variant="secondary" size="md" withArrow>
                  Download Vygor
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Step 2: the brand TikTok account, with the PDF guide. */}
          <Reveal delay={60}>
            <div id="brand-tiktok" className="mt-14 max-w-2xl scroll-mt-24">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-cyan-700">
                {creatorOnboarding.tiktok.label}
              </p>
              <h3 className="mt-2 text-[1.35rem] font-bold leading-snug text-ink">{creatorOnboarding.tiktok.title}</h3>
              <p className="mt-3 text-[0.95rem] font-semibold text-cyan-700">{creatorOnboarding.audience}</p>
              <p className="mt-3 leading-relaxed text-ink-2">{creatorOnboarding.tiktok.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink
                  href={creatorOnboarding.pdf.href}
                  external
                  download={creatorOnboarding.pdf.filename}
                  variant="primary"
                  size="md"
                  withArrow
                >
                  {creatorOnboarding.pdf.label}
                </ButtonLink>
                <p className="text-[0.88rem] text-ink-3">{creatorOnboarding.pdf.note}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <div className="rounded-2xl bg-tint p-6 ring-1 ring-line sm:p-7">
                <h3 className="font-semibold text-ink">{creatorOnboarding.haveReady.title}</h3>
                <ul className="mt-4 space-y-3">
                  {creatorOnboarding.haveReady.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-deep">
                        <Check size={12} />
                      </span>
                      <span className="text-[0.95rem] leading-relaxed text-ink-2">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-ink">{creatorOnboarding.overview.title}</h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {creatorOnboarding.overview.steps.map((s) => (
                    <li
                      key={s.title}
                      className={[
                        "rounded-2xl p-4 ring-1",
                        s.label.includes("Code") ? "bg-mist ring-cyan-600/40" : "bg-white ring-line",
                      ].join(" ")}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-cyan-700">
                        {s.label}
                      </span>
                      <span className="mt-1 block font-semibold text-ink">{s.title}</span>
                      <span className="mt-1 block text-[0.9rem] leading-snug text-ink-2">{s.detail}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-[0.85rem] text-ink-3">{creatorOnboarding.overview.note}</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {creatorOnboarding.parts.map((part) => (
              <details key={part.id} id={part.id} className="group faq-item scroll-mt-24">
                <summary
                  className="flex cursor-pointer list-none items-center justify-between gap-6 py-5
                  text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden"
                >
                  <span className="flex min-w-0 flex-wrap items-center gap-3">
                    <span className="shrink-0 rounded-full bg-leaf-500 px-2.5 py-0.5 text-[0.75rem] font-bold uppercase tracking-wide text-deep">
                      {part.label}
                    </span>
                    <span className="text-[1.02rem] font-semibold leading-snug text-ink">{part.title}</span>
                  </span>
                  <Chevron />
                </summary>
                <div className="space-y-7 pb-8">
                  {part.groups.map((group) => (
                    <div key={group.title}>
                      <h4 className="font-semibold text-ink">{group.title}</h4>
                      {group.intro ? (
                        <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{group.intro}</p>
                      ) : null}
                      <ol
                        className={[
                          "mt-3 max-w-3xl space-y-2.5 text-[0.95rem] leading-relaxed text-ink-2",
                          part.id === "part-a" ? "list-decimal pl-5 marker:font-semibold marker:text-cyan-700" : "list-none",
                        ].join(" ")}
                      >
                        {group.steps.map((s) => (
                          <li key={s.title}>
                            <span className="font-semibold text-ink">{s.title}</span> {s.body}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                  {part.id === "part-b" ? (
                    <p className="max-w-3xl rounded-xl border-l-4 border-cyan-600 bg-mist p-4 text-[0.95rem] leading-relaxed text-ink-2">
                      <span className="font-semibold text-ink">{creatorOnboarding.check.strong}</span>{" "}
                      {creatorOnboarding.check.rest}
                    </p>
                  ) : null}
                </div>
              </details>
            ))}

            <details id="get-ready" className="group faq-item scroll-mt-24">
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-6 py-5
                text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden"
              >
                <span className="flex min-w-0 flex-wrap items-center gap-3">
                  <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-[0.75rem] font-bold uppercase tracking-wide text-cyan-700 ring-1 ring-line">
                    Days 1–3
                  </span>
                  <span className="text-[1.02rem] font-semibold leading-snug text-ink">{creatorOnboarding.grow.title}</span>
                </span>
                <Chevron />
              </summary>
              <div className="pb-8">
                <p className="max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{creatorOnboarding.grow.lead}</p>
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  {creatorOnboarding.grow.stages.map((stage) => (
                    <div key={stage.title} className="rounded-2xl bg-tint p-6 ring-1 ring-line">
                      <h4 className="font-semibold text-ink">{stage.title}</h4>
                      <p className="mt-1 text-[0.85rem] font-medium text-ink-3">{stage.meta}</p>
                      {stage.text ? (
                        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{stage.text}</p>
                      ) : null}
                      <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
                        {stage.items.map((item) => (
                          <li key={item.title} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-cyan-600" />
                            <span>
                              <span className="font-semibold text-ink">{item.title}</span> {item.body}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-5 max-w-3xl rounded-xl border-l-4 border-leaf-500 bg-tint p-4 text-[0.95rem] leading-relaxed text-ink-2">
                  <span className="font-semibold text-ink">{creatorOnboarding.grow.ready.strong}</span>{" "}
                  {creatorOnboarding.grow.ready.rest}
                </p>
              </div>
            </details>

            <details id="stuck" className="group faq-item scroll-mt-24">
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-6 py-5
                text-left transition-colors duration-200 hover:text-cyan-700 [&::-webkit-details-marker]:hidden"
              >
                <span className="flex min-w-0 flex-wrap items-center gap-3">
                  <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-[0.75rem] font-bold uppercase tracking-wide text-cyan-700 ring-1 ring-line">
                    Help
                  </span>
                  <span className="text-[1.02rem] font-semibold leading-snug text-ink">{creatorOnboarding.stuck.title}</span>
                </span>
                <Chevron />
              </summary>
              <div className="pb-8">
                <dl className="max-w-3xl divide-y divide-line rounded-2xl ring-1 ring-line">
                  {creatorOnboarding.stuck.rows.map((row) => (
                    <div key={row.problem} className="grid gap-1 p-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-6">
                      <dt className="font-semibold text-ink">{row.problem}</dt>
                      <dd className="text-[0.95rem] leading-relaxed text-ink-2">{row.fix}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">
                  <span className="font-semibold text-ink">{creatorOnboarding.stuck.dont}</span>
                </p>
                <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">
                  Need help? Email{" "}
                  <a
                    href={helpMailto}
                    className="font-semibold text-cyan-700 underline decoration-cyan-700/30 underline-offset-4 hover:decoration-cyan-700"
                  >
                    {partnersEmail}
                  </a>{" "}
                  {creatorOnboarding.stuck.help}
                </p>
              </div>
            </details>
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl bg-tint p-7 text-center ring-1 ring-line sm:p-8">
              <h3 className="text-[1.25rem] font-bold text-ink">{creatorOnboarding.thanks.title}</h3>
              <p className="mx-auto mt-2 max-w-2xl leading-relaxed text-ink-2">{creatorOnboarding.thanks.body}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- contact ---------------- */}
      {/* Contact first, submission checklist beside it. The old version led with
          "Send a draft", which only speaks to creators already accepted and left
          everyone else with no way to make contact. */}
      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-[2.25rem] lg:scroll-mt-0 bg-tint py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <SectionKicker>{creatorContact.kicker}</SectionKicker>
              <h2 id="contact-heading" className="mt-3 text-[length:var(--text-h2)] text-ink">
                {creatorContact.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                {creatorContact.lead}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Reveal delay={60}>
              <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-line sm:p-8">
                <p className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-3">
                  Email
                </p>
                <a
                  href={mailto}
                  className="mt-2 block break-words text-[1.35rem] font-semibold text-cyan-700 underline decoration-cyan-700/30 underline-offset-[6px] transition-colors hover:decoration-cyan-700 sm:text-[1.5rem]"
                >
                  {partnersEmail}
                </a>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
                  {creatorContact.turnaround}
                </p>

                <p className="mt-8 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-3">
                  Follow
                </p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {links.instagram ? (
                    <li>
                      <a
                        href={links.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-full bg-tint py-2 pl-2 pr-4 text-[0.88rem] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-mist"
                      >
                        <InstagramColor size={20} />
                        @vygor.app
                      </a>
                    </li>
                  ) : null}
                  {links.tiktok ? (
                    <li>
                      <a
                        href={links.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-full bg-tint py-2 pl-2 pr-4 text-[0.88rem] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-mist"
                      >
                        <TiktokColor size={20} />
                        @vygorapp
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-line sm:p-8">
                <h3 className="font-semibold text-ink">{creatorContact.submissionTitle}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">
                  {creatorContact.submissionLead}
                </p>
                <ul className="mt-5 space-y-3">
                  {creatorContact.submission.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-deep">
                        <Check size={12} />
                      </span>
                      <span className="text-[0.95rem] leading-relaxed text-ink-2">{item}</span>
                    </li>
                  ))}
                </ul>

                <SendDraftButton href={mailto} email={partnersEmail} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
        </div>
      </div>
    </>
  );
}
