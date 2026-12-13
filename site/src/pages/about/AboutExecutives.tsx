import Reveal from "../../components/Reveal";
import PageHero from "../../components/PageHero";
import CtaBanner from "../../components/CtaBanner";
import { Section } from "../../components/PageBlocks";
import { aboutExecutives as d } from "../../data/about";

export default function AboutExecutives() {
  return (
    <>
      <PageHero
        eyebrow="회사소개 · 경영진 소개"
        title={d.hero.title}
        sub={d.hero.sub}
        primary={d.hero.cta}
      />

      {/* 1. 도입 */}
      <Section tone="paper">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-brand uppercase">
                경영진
              </p>
              <h2 className="mt-3 text-[1.5rem] leading-[1.35] font-bold tracking-[-0.015em] text-ink sm:text-[1.75rem]">
                {d.intro.title}
              </h2>
              <div className="mt-6 h-[3px] w-14 bg-brand" aria-hidden="true" />
            </div>
            <div className="lg:col-span-7">
              <p className="text-[0.9688rem] leading-[1.9] text-ink/85">{d.intro.body}</p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2. 인물 카드 */}
      <Section tone="surface" eyebrow="People" heading="경영진 소개">
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {d.people.map((person, i) => (
            <Reveal key={person.name} delay={i * 60}>
              <article className="rounded-sq border border-line bg-paper p-6 lg:p-8">
                <div className="flex items-center gap-5 sm:gap-6">
                  {person.photo && (
                    <img
                      {...person.photo}
                      alt={`${person.name} ${person.position}`}
                      loading="lazy"
                      className="h-auto w-28 shrink-0 rounded-sq sm:w-36"
                    />
                  )}
                  <div>
                    <p className="text-[0.75rem] font-semibold text-brand">{person.position}</p>
                    <h3 className="mt-2 text-[1.5rem] font-bold text-ink">{person.name}</h3>
                  </div>
                </div>
                <dl className="mt-6 border-t border-line">
                  <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-[0.8125rem] leading-[1.7] font-semibold text-muted">학력</dt>
                    <dd className="text-[0.875rem] leading-[1.7] text-ink">{person.education}</dd>
                  </div>
                  <div className="grid gap-2 pt-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-[0.8125rem] leading-[1.7] font-semibold text-muted">주요 경력</dt>
                    <dd>
                      <ul className="space-y-2.5">
                        {person.career.map(({ period, description }) => (
                          <li key={period} className="grid grid-cols-[5.25rem_minmax(0,1fr)] gap-2 text-[0.875rem] leading-[1.7]">
                            <span className="font-medium text-muted">{period}</span>
                            <span className="text-ink">{description}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3. 경영진 공동 메시지 */}
      <Section tone="paper">
        <Reveal>
          <div className="bg-navy p-7 lg:p-12" style={{ borderRadius: "3px" }}>
            <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-white/55 uppercase">
              경영진 공동 메시지
            </p>
            <h2 className="mt-4 text-[1.375rem] leading-[1.4] font-bold text-white sm:text-[1.5rem]">
              {d.jointMessage.title}
            </h2>
            <p className="mt-6 max-w-3xl text-[0.9375rem] leading-[1.9] text-white/85">
              {d.jointMessage.body}
            </p>
          </div>
        </Reveal>
      </Section>

      <CtaBanner
        title={d.cta.title}
        primary={d.cta.primary}
        secondary={d.cta.secondary}
        showReplyNotice={false}
      />
    </>
  );
}
