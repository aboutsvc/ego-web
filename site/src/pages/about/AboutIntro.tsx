import Reveal from "../../components/Reveal";
import PageHero from "../../components/PageHero";
import CtaBanner from "../../components/CtaBanner";
import { CardGrid, Checklist, InfoTable, Section, SubjectTable } from "../../components/PageBlocks";
import { aboutIntro as d } from "../../data/about";

export default function AboutIntro() {
  return (
    <>
      <PageHero
        eyebrow="회사소개 · EGO 소개"
        title={d.hero.title}
        sub={d.hero.sub}
        primary={d.hero.cta}
      />

      {/* 1. EGO의 뜻 */}
      <Section tone="paper" eyebrow="EGO의 뜻" heading={d.meaning.title} lead={d.meaning.lead}>
        <div className="mt-10">
          <CardGrid cards={d.meaning.cards} columns={3} />
        </div>
      </Section>

      {/* 2. 존재 이유 */}
      <Section tone="surface">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-brand uppercase">
                EGO가 존재하는 이유
              </p>
              <h2 className="mt-3 text-[1.5rem] leading-[1.35] font-bold tracking-[-0.015em] text-ink sm:text-[1.75rem]">
                {d.why.title}
              </h2>
              <div className="mt-6 h-[3px] w-14 bg-brand" aria-hidden="true" />
            </div>
            <div className="lg:col-span-7">
              <p className="text-[0.9688rem] leading-[1.9] text-ink/85">{d.why.body}</p>
              <p className="mt-5 border-l-2 border-brand pl-4 text-[0.875rem] leading-[1.8] text-muted">
                {d.why.sub}
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 3. 사업 구조 */}
      <Section tone="paper" eyebrow="사업 구조" heading={d.structure.title}>
        <div className="mt-10">
          <Reveal>
            <SubjectTable rows={d.structure.rows} />
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-6 max-w-3xl text-[0.9063rem] leading-[1.85] text-muted">
              {d.structure.desc}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* 4. 공급 전후 담당 업무 */}
      <Section tone="surface" eyebrow="담당 업무" heading={d.phases.title}>
        <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-3">
          {d.phases.groups.map((group, i) => (
            <Reveal key={group.label} delay={i * 60} className="h-full">
              <div className="h-full bg-paper p-6 lg:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-[0.9375rem] font-bold tracking-[0.06em] text-brand">
                    {group.label}
                  </h3>
                  <span className="text-[0.625rem] font-semibold text-brand/45 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5 border-t border-line pt-5">
                  <Checklist items={group.items} columns={1} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. 고객에게 제공하는 가치 */}
      <Section tone="paper" eyebrow="제공 가치" heading={d.values.title}>
        <div className="mt-10">
          <CardGrid cards={d.values.cards} columns={4} />
        </div>
      </Section>

      {/* 6. 회사 개요 */}
      <Section tone="surface" eyebrow="회사 개요" heading={d.overview.title}>
        <Reveal>
          <div className="mt-10 border border-line bg-paper p-6 lg:p-8" style={{ borderRadius: "3px" }}>
            <InfoTable rows={d.overview.rows} />
          </div>
        </Reveal>
      </Section>

      <CtaBanner
        tone="paper"
        title={d.cta.title}
        primary={d.cta.primary}
        secondary={d.cta.secondary}
        showReplyNotice={false}
      />
    </>
  );
}
