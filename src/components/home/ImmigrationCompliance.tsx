import { immigrationContent } from "@/data/home";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Reveal";

const mono =
  "font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-fg-muted";
const subhead =
  "font-[family-name:var(--font-display)] text-2xl font-medium leading-snug text-heading";

export default function ImmigrationCompliance() {
  const {
    eyebrow,
    heading,
    intro,
    registrations,
    registrationNotes,
    legal,
    whyItMatters,
    visaCategories,
    visaNote,
    renewals,
    frro,
  } = immigrationContent;

  return (
    <section
      id="immigration"
      className="surface-light border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            heading={[heading[0], heading[1].replace(/\.$/, "")]}
            align="left"
          />
        </Reveal>

        {/* Intro */}
        <Reveal className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-[1.7] text-fg md:text-lg lg:col-span-8">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Key registrations */}
        <Reveal className="mt-14">
          <h3 className={subhead}>The key registrations</h3>
          <div className="mt-6 border-t border-line-strong/80">
            <div
              className={`hidden grid-cols-[minmax(0,0.9fr)_minmax(0,2.2fr)_minmax(0,1fr)] gap-6 border-b border-line py-3 md:grid ${mono}`}
              aria-hidden
            >
              <span>Requirement</span>
              <span>What it is</span>
              <span>Deadline</span>
            </div>
            <ul>
              {registrations.map((r) => (
                <li
                  key={r.id}
                  className="grid gap-2 border-b border-line py-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2.2fr)_minmax(0,1fr)] md:gap-6"
                >
                  <p className="font-[family-name:var(--font-display)] text-xl font-medium text-heading">
                    {r.name}
                    {r.alias && (
                      <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-[11px] font-normal uppercase tracking-[0.12em] text-accent">
                        {r.alias}
                      </span>
                    )}
                  </p>
                  <p className="text-sm leading-relaxed text-fg/80 md:text-base">{r.what}</p>
                  <p className="text-sm font-medium text-heading">
                    <span className={`mr-2 md:hidden ${mono}`}>Deadline</span>
                    {r.deadline}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-fg-muted">
            {registrationNotes.map((n) => (
              <li key={n} className="flex gap-2">
                <span aria-hidden className="text-accent">
                  ※
                </span>
                {n}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Legal framework + why it matters */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className={subhead}>{legal.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-fg/80 md:text-base">{legal.intro}</p>
            <ul className="mt-5 space-y-3 border-l border-line-strong pl-5 text-sm leading-relaxed text-fg/80 md:text-base">
              {legal.points.map((pt) => (
                <li key={pt.label}>
                  <strong className="font-medium text-heading">{pt.label}</strong> {pt.text}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-fg/80 md:text-base">{legal.outro}</p>
          </Reveal>

          <Reveal>
            <h3 className={subhead}>Why this matters for you</h3>
            <ol className="mt-4 border-t border-line">
              {whyItMatters.map((w, i) => (
                <li
                  key={w.label}
                  className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3.5"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-fg/80 md:text-base">
                    <strong className="font-medium text-heading">{w.label}:</strong> {w.text}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Visa categories + renewals */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className={subhead}>Visa categories</h3>
            <table className="mt-4 w-full border-t border-line text-left text-sm md:text-base">
              <thead>
                <tr className={mono}>
                  <th scope="col" className="w-20 py-3 font-normal">
                    Visa
                  </th>
                  <th scope="col" className="py-3 font-normal">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                {visaCategories.map((v) => (
                  <tr key={v.code} className="border-t border-line">
                    <th
                      scope="row"
                      className="py-3 font-[family-name:var(--font-display)] text-lg font-medium text-heading"
                    >
                      {v.code}
                    </th>
                    <td className="py-3 text-fg/80">{v.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">{visaNote}</p>
          </Reveal>

          <Reveal>
            <h3 className={subhead}>Renewals, changes and travel</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg/80 md:text-base">
              {renewals.map((r) => (
                <li key={r} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-8 border border-line bg-card-alt p-5">
              <p className={mono}>FRRO Chennai</p>
              <p className="mt-2 text-sm leading-relaxed text-fg/80">{frro.note}</p>
              <address className="mt-3 text-sm not-italic leading-relaxed text-heading">
                {frro.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
