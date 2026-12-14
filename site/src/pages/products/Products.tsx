import { lazy, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Container from "../../components/Container";
import PageHero from "../../components/PageHero";
import ProductCards from "../../components/ProductCards";
import { Section } from "../../components/PageBlocks";
import {
  powerDistributionPath,
  productAsset,
  productCollections,
  productDivisions,
  productsPath,
  type ProductGroup,
  type ProductPage,
  type ProductSection,
} from "../../data/products";

function loadCatalog(load: () => Promise<{ default: unknown }>) {
  return lazy(async () => {
    const { default: entries } = await load();
    const pages = new Map((entries as ProductPage[]).map((page) => [page.path, page]));

    return {
      default: function CatalogPage({ path }: { path: string }) {
        const page = pages.get(path);
        return page ? <ProductDetails page={page} /> : <Navigate to={productsPath} replace />;
      },
    };
  });
}

const catalogViews: Record<string, ReturnType<typeof loadCatalog>> = {
  [powerDistributionPath]: loadCatalog(() => import("../../data/products.json")),
  "/products/low-voltage": loadCatalog(() => import("../../data/products-low-voltage.json")),
  "/products/medium-voltage": loadCatalog(() => import("../../data/products-medium-voltage.json")),
};
const faqPageSize = 6;

// 제품 본문은 원문에서 표, 목록, 이미지 등 허용된 HTML만 추출한 정적 데이터다.
function ProductHtml({ html }: { html: string }) {
  return <div className="product-html" dangerouslySetInnerHTML={{ __html: html }} />;
}

function ProductGroups({ categories }: { categories: ProductGroup[] }) {
  return (
    <div className="space-y-12">
      {categories.map((category) => {
        const { products } = category;
        return (
          <article key={category.href}>
            <h3 className="mb-5 text-xl font-bold text-ink">
              <Link to={category.href} className="inline-flex items-center gap-2 hover:text-brand hover:underline">
                {category.title} <span aria-hidden="true" className="text-brand">→</span>
              </Link>
            </h3>
            <ProductCards items={products.length ? products : [category]} heading="h4" />
          </article>
        );
      })}
    </div>
  );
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
  const [selectedProduct, setSelectedProduct] = useState("");
  const [page, setPage] = useState(1);
  const keyword = query.trim().toLowerCase();
  const products = [...new Set(section.items.flatMap(({ product }) => product ? [product] : []))];
  const items = section.items.filter(({ question, answer, product }) =>
    (!selectedProduct || product === selectedProduct) &&
    `${question} ${answer} ${product ?? ""}`.toLowerCase().includes(keyword),
  );
  const pageCount = Math.ceil(items.length / faqPageSize);
  const first = (page - 1) * faqPageSize;
  const pageItems = items.slice(first, first + faqPageSize);

  return (
    <div>
      <div className="mb-5 grid max-w-2xl gap-4 sm:grid-cols-2">
        {products.length > 1 && (
          <label className="block text-sm font-semibold text-ink">
            제품 선택
            <select
              value={selectedProduct}
              onChange={(event) => {
                setSelectedProduct(event.target.value);
                setPage(1);
              }}
              className="mt-2 block w-full border border-line-strong bg-paper px-4 py-2.5 font-normal"
            >
              <option value="">전체 제품</option>
              {products.map((product) => <option key={product}>{product}</option>)}
            </select>
          </label>
        )}
        <label className="block text-sm font-semibold text-ink">
          FAQ 검색
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            className="mt-2 block w-full border border-line-strong bg-paper px-4 py-2.5 font-normal"
          />
        </label>
      </div>
      {pageItems.length > 0 ? (
        <div className="divide-y divide-line border border-line bg-paper">
          {pageItems.map(({ id, question, answer, type, product }) => (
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
      {pageCount > 1 && (
        <nav aria-label="FAQ 페이지" className="mt-5 flex flex-wrap gap-2">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              aria-label={`${number}페이지`}
              aria-current={number === page ? "page" : undefined}
              onClick={() => setPage(number)}
              className="min-w-9 border border-line-strong bg-paper px-2 py-1.5 text-sm text-ink hover:border-brand aria-[current=page]:border-brand aria-[current=page]:bg-brand aria-[current=page]:text-white"
            >
              {number}
            </button>
          ))}
        </nav>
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
    case "products": {
      const collection = productCollections.find(({ href }) => href === page.path);
      if (collection) return <ProductGroups categories={collection.groups} />;
      const group = productCollections.flatMap(({ groups }) => groups).find(({ href }) => href === page.path);
      return <ProductCards items={group?.products ?? []} />;
    }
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
            <div className="min-[1025px]:hidden"><ProductHtml html={section.mobileHtml} /></div>
            <div className="hidden min-[1025px]:block"><ProductHtml html={section.html} /></div>
          </>
        );
      }
      return <ProductHtml html={section.html} />;
  }
}

export default function Products() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "");

  if (path === productsPath) {
    const collections = productDivisions.flatMap((division) =>
      division.collections.map((collection) => ({ ...collection, subtitle: division.title })),
    );
    return (
      <>
        <PageHero eyebrow="LS ELECTRIC" title="제품 소개" />
        <Section>
          <ProductCards items={collections} heading="h2" />
        </Section>
      </>
    );
  }

  const collection = productCollections.find(({ href, groups }) =>
    href === path || groups.some((group) => group.href === path || group.products.some((product) => product.href === path)),
  );
  const Catalog = collection && catalogViews[collection.href];
  return Catalog ? <Catalog path={path} /> : <Navigate to={productsPath} replace />;
}

function ProductDetails({ page }: { page: ProductPage }) {
  const heroImage = page.image ?? page.thumbnail;

  return (
    <>
      <PageHero
        eyebrow="제품 소개"
        title={page.title}
        visual={heroImage && (
          <div className="flex max-w-sm justify-center bg-paper p-4 lg:justify-self-end">
            <img
              src={productAsset(heroImage.src)}
              alt={heroImage.alt}
              className="max-h-56 w-full object-contain"
            />
          </div>
        )}
      >
        {(page.intro || page.subtitle || page.status) && (
          <div className="mt-5 max-w-2xl text-white/80">
            {page.status && (
              <p className="mb-2 text-sm font-semibold text-white">{page.status === "new" ? "신제품" : "단종"}</p>
            )}
            {page.subtitle && <p className="text-lg font-semibold text-white">{page.subtitle}</p>}
            {page.intro && <div className="mt-3"><ProductHtml html={page.intro} /></div>}
          </div>
        )}
      </PageHero>

      <div className="border-b border-line bg-paper">
        <Container className="py-4">
          <nav aria-label="제품 분류" className="mb-3">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Link to={productsPath} className="text-brand hover:underline">제품 소개</Link>
                <span aria-hidden="true">/</span>
              </li>
              {page.parents.map((parent) => (
                <li key={parent.href} className="flex items-center gap-2">
                  <Link to={parent.href} className="text-brand hover:underline">{parent.title}</Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
              <li aria-current="page">{page.label}</li>
            </ol>
          </nav>
          {page.sections.some((section) => section.title) && (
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
          )}
        </Container>
      </div>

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
