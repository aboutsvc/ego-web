import PageHero from "../../components/PageHero";
import CtaBanner from "../../components/CtaBanner";
import { Section } from "../../components/PageBlocks";
import { supportNotice as d } from "../../data/support";

export default function SupportNotice() {
  return (
    <>
      <PageHero eyebrow="고객지원 · 공지사항" title={d.hero.title} sub={d.hero.sub} />

      <Section tone="paper" eyebrow="Notice" heading="공지사항" lead={d.intro}>
        <p className="mt-10 border border-line bg-surface px-5 py-8 text-center text-[0.9375rem] text-muted">
          {d.emptyState}
        </p>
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
