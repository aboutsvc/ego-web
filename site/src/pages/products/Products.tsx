import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Container from "../../components/Container";
import PageHero from "../../components/PageHero";
import ProductCards from "../../components/ProductCards";
import { Section } from "../../components/PageBlocks";
import {
  productAsset,
  productsPath,
  type ProductPage,
  type ProductSection,
} from "../../data/products";
import entries from "../../data/products.json";

const productPages = new Map((entries as ProductPage[]).map((page) => [page.path, page]));

// 제품 본문은 원문에서 표, 목록, 이미지 등 허용된 HTML만 추출한 정적 데이터다.
function ProductHtml({ html }: { html: string }) {
  return <div className="product-html" dangerouslySetInnerHTML={{ __html: html }} />;
}

function DownloadCard({ page }: { page: ProductPage }) {
  const image = page.thumbnail ?? page.image;
  return (
    <a
      href={page.downloadUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex max-w-2xl flex-col border border-line bg-paper hover:border-brand sm:flex-row"
    >
      {image && (
        <div className="flex items-center justify-center border-b border-line bg-surface p-4 sm:w-40 sm:shrink-0 sm:border-r sm:border-b-0">
          <img src={productAsset(image.src)} alt="" className="h-24 w-full object-contain" loading="lazy" />
        </div>
      )}
      <div className="p-5 sm:p-6">
        <p className="text-sm font-semibold text-muted">{page.label}</p>
        <p className="mt-1 font-bold text-brand group-hover:underline">LS ELECTRIC 공식 자료실 열기 ↗</p>
        <p className="mt-2 text-sm text-muted">새 탭에서 카탈로그, 사용설명서, CAD 등 등록된 자료를 확인할 수 있습니다.</p>
      </div>
    </a>
  );
}

function Faq({ section, source }: { section: Extract<ProductSection, { kind: "faq" }>; source: string }) {
  const [query, setQuery] = useState("");
  const keyword = query.trim().toLowerCase();
  const items = section.items.filter(({ question, answer, product }) =>
    `${question} ${answer} ${product ?? ""}`.toLowerCase().includes(keyword),
  );

  return (
    <div>
      {section.items.length > 6 && (
        <label className="mb-5 block max-w-md text-sm font-semibold text-ink">
          FAQ 검색
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 block w-full border border-line-strong bg-paper px-4 py-2.5 font-normal"
          />
        </label>
      )}
      {items.length > 0 ? (
        <div className="divide-y divide-line border border-line bg-paper">
          {items.map(({ id, question, answer, type, product }) => (
            <details key={id} className="p-5 open:bg-surface">
              <summary className="cursor-pointer font-semibold text-ink">
                {(type || product) && <span className="mr-2 text-xs font-medium text-muted">{[type, product].filter(Boolean).join(" · ")}</span>}
                {question}
              </summary>
              <div className="mt-4 text-muted"><ProductHtml html={answer} /></div>
            </details>
          ))}
        </div>
      ) : (
        <p role="status" className="py-4 text-sm text-muted">검색 결과가 없습니다.</p>
      )}
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-brand">
        <Link to="/support/inquiry" className="underline underline-offset-4">문의하기</Link>
        {section.total > section.items.length && (
          <a href={source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            LS ELECTRIC에서 전체 FAQ 보기 (새 탭) ↗
          </a>
        )}
      </div>
    </div>
  );
}

function SectionContent({ page, section }: { page: ProductPage; section: ProductSection }) {
  switch (section.kind) {
    case "products":
      return <ProductCards items={page.children} />;
    case "related":
      return <ProductCards items={page.related} />;
    case "downloads":
      return <DownloadCard page={page} />;
    case "faq":
      return <Faq key={page.path} section={section} source={page.source} />;
    case "content":
      if (section.mobileHtml) {
        return (
          <>
            <div className="md:hidden"><ProductHtml html={section.mobileHtml} /></div>
            <div className="hidden md:block"><ProductHtml html={section.html} /></div>
          </>
        );
      }
      return <ProductHtml html={section.html} />;
  }
}

export default function Products() {
  const { pathname } = useLocation();
  const page = productPages.get(pathname.replace(/\/$/, ""));
  if (!page) return <Navigate to={productsPath} replace />;

  return (
    <>
      <PageHero eyebrow="제품 소개" title={page.title}>
        {(page.intro || page.subtitle || page.image) && (
          <div className={`mt-5 grid items-start gap-6 ${page.image ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : ""}`}>
            <div className="max-w-2xl text-white/80">
              {page.subtitle && <p className="text-lg font-semibold text-white">{page.subtitle}</p>}
              {page.intro && <div className="mt-3"><ProductHtml html={page.intro} /></div>}
            </div>
            {page.image && (
              <div className="flex max-w-sm justify-center bg-paper p-4 lg:justify-self-end">
                <img
                  src={productAsset(page.image.src)}
                  alt={page.image.alt}
                  className="max-h-56 w-full object-contain"
                />
              </div>
            )}
          </div>
        )}
      </PageHero>

      {(page.parents.length > 0 || page.sections.filter((section) => section.title).length > 1) && (
        <div className="border-b border-line bg-paper">
          <Container className="py-4">
            {page.parents.length > 0 && (
              <nav aria-label="제품 분류" className="mb-3">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                  {page.parents.map((parent) => (
                    <li key={parent.href} className="flex items-center gap-2">
                      <Link to={parent.href} className="text-brand hover:underline">{parent.title}</Link>
                      <span aria-hidden="true">/</span>
                    </li>
                  ))}
                  <li aria-current="page">{page.label}</li>
                </ol>
              </nav>
            )}
            <nav aria-label="이 페이지의 내용" className="flex flex-wrap gap-x-5 gap-y-2">
              {page.sections.map((section, index) => section.title && (
                <button
                  key={index}
                  type="button"
                  className="py-1 text-sm font-semibold text-ink hover:text-brand hover:underline"
                  onClick={() => {
                    const target = document.getElementById(`product-section-${index}`);
                    target?.focus({ preventScroll: true });
                    target?.scrollIntoView({ block: "start" });
                  }}
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </Container>
        </div>
      )}

      {page.sections.map((section, index) => (
        <Section key={index} id={`product-section-${index}`} heading={section.title} tone={index % 2 ? "surface" : "paper"}>
          <div className={section.title ? "mt-7" : undefined}>
            <SectionContent page={page} section={section} />
          </div>
        </Section>
      ))}
      <Container className="py-6">
        <a href={page.source} target="_blank" rel="noopener noreferrer" className="text-sm text-brand underline underline-offset-4">
          LS ELECTRIC 원본 페이지 보기 (새 탭) ↗
        </a>
      </Container>
    </>
  );
}
