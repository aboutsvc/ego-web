import Reveal from "../../components/Reveal";
import PageHero from "../../components/PageHero";
import { Checklist, NoteBox, Section, StepList } from "../../components/PageBlocks";
import { company, replyNotice } from "../../data/site";
import { supportInquiry as d } from "../../data/support";

export default function SupportInquiry() {
  return (
    <>
      <PageHero
        eyebrow="고객지원 · 제품·견적 문의"
        title={d.hero.title}
        sub={d.hero.sub}
        note={d.hero.note}
      />

      <Section tone="surface" heading={d.email.title}>
        <div className="mt-6 rounded-[3px] border border-line bg-paper p-6 lg:p-8">
          <a
            href={`mailto:${company.email}?subject=${encodeURIComponent(d.hero.title)}`}
            className="inline-flex min-h-11 items-center break-all font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
          >
            {company.email}
          </a>
          <p className="mt-2 text-[0.875rem] leading-[1.75] text-muted">{d.email.note}</p>
        </div>
      </Section>

      {/* 1. 접수 가능 항목 */}
      <Section tone="paper" eyebrow="문의 가능 항목" heading={d.acceptable.title}>
        <Reveal>
          <div className="mt-10 border border-line bg-paper p-6 lg:p-8" style={{ borderRadius: "3px" }}>
            <Checklist items={d.acceptable.items} columns={2} />
            <p className="mt-6 border-t border-line pt-5 text-[0.8438rem] leading-[1.75] text-muted">
              {d.acceptable.note}
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 2. 준비 정보 */}
      <Section tone="surface" eyebrow="준비 정보" heading={d.prepare.title}>
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal className="h-full">
            <div className="h-full border border-line bg-paper p-6 lg:p-7" style={{ borderRadius: "3px" }}>
              <h3 className="text-[0.875rem] font-bold text-brand">{d.prepare.essential.label}</h3>
              <div className="mt-5 border-t border-line pt-5">
                <Checklist items={d.prepare.essential.items} columns={1} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={60} className="h-full">
            <div className="h-full border border-line bg-paper p-6 lg:p-7" style={{ borderRadius: "3px" }}>
              <h3 className="text-[0.875rem] font-bold text-ink">{d.prepare.helpful.label}</h3>
              <div className="mt-5 border-t border-line pt-5">
                <Checklist items={d.prepare.helpful.items} columns={1} />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 3. 접수 이후 처리 흐름 */}
      <Section tone="surface" eyebrow="처리 흐름" heading={d.flow.title}>
        <Reveal>
          <div className="mt-10">
            <StepList steps={d.flow.steps} />
          </div>
        </Reveal>
        <Reveal delay={60}>
          <p className="mt-6 text-[0.8438rem] leading-[1.75] text-muted">{replyNotice}</p>
        </Reveal>
      </Section>

      {/* 4. 긴급 문의 안내 */}
      <Section tone="paper" eyebrow="긴급 문의" heading={d.urgent.title}>
        <Reveal>
          <NoteBox className="mt-10">
            <p className="max-w-3xl text-[0.9063rem] leading-[1.85] text-ink/85">{d.urgent.body}</p>
          </NoteBox>
        </Reveal>
      </Section>
    </>
  );
}
