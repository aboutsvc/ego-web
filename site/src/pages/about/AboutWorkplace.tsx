import Reveal from "../../components/Reveal";
import PageHero from "../../components/PageHero";
import { Section } from "../../components/PageBlocks";
import { aboutWorkplace as d } from "../../data/about";
import { company } from "../../data/site";

export default function AboutWorkplace() {
  return (
    <>
      <PageHero eyebrow="회사소개 · 사업장 소개" title={d.title} />

      <Section tone="paper" heading="오시는 길">
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <address className="text-[1rem] leading-[1.7] font-semibold text-ink not-italic">
                {company.address}
              </address>
              <p className="mt-2 text-[0.875rem] leading-[1.75] text-muted">{d.visitNote}</p>
              <a
                href={`mailto:${company.email}`}
                className="mt-2 inline-block text-[0.875rem] font-semibold text-brand underline-offset-4 hover:underline"
              >
                {company.email}
              </a>
            </div>
            <a
              href={d.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sq border border-line-strong px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-brand"
            >
              Google 지도에서 보기
            </a>
          </div>
          <iframe
            src={d.mapEmbedUrl}
            title="Google 지도에서 보는 EGO 사업장 위치"
            loading="lazy"
            allowFullScreen
            className="mt-6 block h-72 w-full rounded-sq border border-line sm:h-96"
          />
        </Reveal>
      </Section>
    </>
  );
}
