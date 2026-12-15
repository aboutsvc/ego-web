import { Link } from "react-router-dom";
import Container from "./Container";
import Logo from "./Logo";
import { productCollections } from "../data/products";
import { company, footer, navItems } from "../data/site";

// 제품소개는 내비게이션 데이터에 하위 메뉴가 없으므로 제품 분류를 하위 항목으로 표시한다.
const footerNav = navItems.map((item) =>
  item.base === "/products"
    ? { ...item, children: productCollections.map(({ title, href }) => ({ label: title, path: href })) }
    : item,
);

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* 브랜드 */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo className="h-[60px] rounded-sm bg-paper p-2" />
              <ul lang="en" className="space-y-0.5 text-[0.625rem] tracking-[0.12em] text-white/65 uppercase">
                {company.englishMeanings.map((meaning) => <li key={meaning}>{meaning}</li>)}
              </ul>
            </div>
            <p className="mt-6 max-w-sm text-[0.875rem] leading-[1.8] text-white/60">
              {footer.intro}
            </p>
          </div>

          {/* 사이트맵 */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4 lg:gap-x-4">
            {footerNav.map((item) => (
              <div key={item.base}>
                <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-white/40">
                  {item.base === "/products" ? (
                    <Link
                      to={item.path}
                      className="transition-colors duration-150 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
                </p>
                {item.children && (
                  <ul className="mt-4 space-y-2.5">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <Link
                          to={child.path}
                          className="text-[0.8125rem] text-white/70 transition-colors duration-150 hover:text-white"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/12 py-6">
          <address className="flex flex-wrap gap-x-8 gap-y-2 text-[0.8125rem] leading-[1.7] text-white/65 not-italic">
            <span>{company.legalName}</span>
            <span className="flex flex-wrap gap-x-2">
              <span>대표이사</span>
              <Link to="/about/executives" className="transition-colors duration-150 hover:text-white">
                {company.ceoName}
              </Link>
            </span>
            <Link to="/about/workplace" className="transition-colors duration-150 hover:text-white">
              {company.address}
            </Link>
            <span className="flex flex-wrap gap-x-2">
              <span>방문 문의</span>
              <a href={`mailto:${company.email}`} className="transition-colors duration-150 hover:text-white">
                {company.email}
              </a>
            </span>
          </address>
        </div>

        <p className="border-t border-white/12 py-7 text-[0.75rem] text-white/45">{footer.copyright}</p>
      </Container>

      {/* 하단 블루 라인 */}
      <div className="h-1 w-full bg-brand" aria-hidden="true" />
    </footer>
  );
}
