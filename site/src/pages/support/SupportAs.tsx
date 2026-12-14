import type { ReactNode } from "react";
import Container from "../../components/Container";
import PageHero from "../../components/PageHero";
import { Section } from "../../components/PageBlocks";
import { supportAs as d } from "../../data/support";

const tableClass = "w-full min-w-[720px] border-collapse bg-paper text-left text-[0.875rem] leading-[1.65] text-ink";
const headerClass = "border-b border-line-strong bg-surface px-4 py-3 font-semibold whitespace-nowrap";
const cellClass = "border-b border-line px-4 py-3.5 align-top whitespace-pre-line";
const compactCellClass = "border-b border-line px-4 py-3.5 align-top whitespace-pre";

function TableScroll({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-6 lg:mt-10">
      <p className="mb-2 hidden text-[0.8125rem] text-muted max-[784px]:block">
        표를 좌우로 스크롤해 전체 내용을 확인할 수 있습니다.
      </p>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto border-x border-t border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {children}
      </div>
    </div>
  );
}

export default function SupportAs() {
  return (
    <>
      <PageHero
        eyebrow="고객지원"
        title="A/S 접수"
        sub="LS ELECTRIC 국내 서비스센터의 제품별 연락처를 확인하세요."
      />

      <section aria-labelledby="as-consultation" className="border-b border-line bg-brand-soft py-7 sm:py-9">
        <Container className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="as-consultation" className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              신속한 서비스, 든든한 기술상담
            </h2>
            <p className="mt-2 text-sm text-muted">LS ELECTRIC 기술상담센터 · 전국 어디서나</p>
          </div>
          <a
            href={`tel:${d.consultationPhone}`}
            className="inline-flex min-h-11 items-center rounded-[3px] bg-brand px-5 py-2.5 text-lg font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-dark"
          >
            {d.consultationPhone}
          </a>
        </Container>
      </section>

      <Section heading="전력기기">
        <TableScroll label="전력기기 서비스센터">
          <table className={tableClass} aria-label="전력기기 서비스센터">
            <colgroup span={2} />
            <colgroup span={3} />
            <thead>
              <tr>
                <th scope="colgroup" colSpan={2} className={headerClass}>지역</th>
                <th scope="col" className={headerClass}>주소</th>
                <th scope="col" className={headerClass}>전화/팩스</th>
                <th scope="col" className={headerClass}>약도</th>
              </tr>
            </thead>
            <tbody>
              {d.devices.map(({ region, city, address, contact, coordinates }) => (
                <tr key={city}>
                  <td className={compactCellClass}>{region}</td>
                  <th scope="row" className={`${compactCellClass} font-semibold`}>{city}</th>
                  <td className={cellClass}>{address}</td>
                  <td className={compactCellClass}>{contact}</td>
                  <td className={compactCellClass}>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordinates)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${city} 서비스센터 약도 보기 (새 탭)`}
                      className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
                    >
                      약도 보기
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
      </Section>

      <Section tone="surface" heading="전력시스템">
        <TableScroll label="전력시스템 서비스센터">
          <table className={tableClass} aria-label="전력시스템 서비스센터">
            <thead>
              <tr>
                <th scope="col" className={headerClass}>지역</th>
                <th scope="col" className={headerClass}>제품</th>
                <th scope="col" className={headerClass}>주소</th>
                <th scope="col" className={headerClass}>연락처</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className={`${compactCellClass} font-semibold`}>{d.system.region}</th>
                <td className={cellClass}>{d.system.products}</td>
                <td className={cellClass}>{d.system.address}</td>
                <td className={compactCellClass}>{d.system.contact}</td>
              </tr>
            </tbody>
          </table>
        </TableScroll>
        <p className="mt-5 text-[0.8125rem] text-muted">
          출처{" "}
          <a
            href={d.source}
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
          >
            LS ELECTRIC 서비스센터 안내
          </a>
        </p>
      </Section>
    </>
  );
}
