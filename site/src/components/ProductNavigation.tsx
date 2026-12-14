import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { NavLink } from "react-router-dom";
import { productCollections, productDivisions, productsPath } from "../data/products";
import type { NavItem } from "../data/site";
import Container from "./Container";

function getSelection(pathname: string) {
  const path = pathname.replace(/\/$/, "");
  for (const collection of productCollections) {
    const group = collection.groups.find(({ href, products }) =>
      href === path || products.some((product) => product.href === path),
    );
    if (group || collection.href === path) return { collection, group };
  }
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden="true"
      className={expanded ? "rotate-180" : undefined}
    >
      <path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const productGroupLinkClass = "block rounded-sq px-3 py-3 text-sm hover:bg-brand-soft hover:text-brand aria-[current=page]:bg-brand-soft aria-[current=page]:font-semibold aria-[current=page]:text-brand lg:py-2";
const productMenuColumns = productDivisions
  .map(({ collections }) => `minmax(0, ${collections.length}fr)`)
  .join(" ");

function ProductCollectionMenu({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  const menuId = useId();
  const current = getSelection(pathname);
  const [expandedCollection, setExpandedCollection] = useState(current?.collection.href);

  return (
    <div
      className="grid items-start gap-5 lg:grid-cols-[var(--product-menu-columns)] lg:gap-6"
      style={{ "--product-menu-columns": productMenuColumns } as CSSProperties}
    >
      {productDivisions.map((division, divisionIndex) => {
        const headingId = `${menuId}-${divisionIndex}`;

        return (
          <section key={division.title} aria-labelledby={headingId}>
            <h2 id={headingId} className="mb-3 border-b border-line pb-2 text-sm font-bold text-brand">
              {division.title}
            </h2>
            <div className="grid items-start gap-2 lg:auto-cols-fr lg:grid-flow-col lg:gap-4">
              {division.collections.map((entry, index) => {
                const expanded = entry.href === expandedCollection;
                const groupListId = `${headingId}-${index}`;

                return (
                  <div key={entry.href} className={`min-w-0 rounded-sq border ${expanded ? "border-brand-tint" : "border-line"}`}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={groupListId}
                      onClick={() => setExpandedCollection(expanded ? undefined : entry.href)}
                      className="flex w-full items-center justify-between gap-3 bg-surface px-4 py-3 text-left text-sm font-semibold text-ink hover:bg-brand-soft hover:text-brand aria-expanded:bg-brand-soft aria-expanded:text-brand"
                    >
                      {entry.title} <Chevron expanded={expanded} />
                    </button>
                    <ul id={groupListId} hidden={!expanded} className="space-y-0.5 border-t border-line bg-paper p-1">
                      <li className="border-b border-line pb-0.5">
                        <NavLink
                          to={entry.href}
                          end
                          onClick={onNavigate}
                          className={`${productGroupLinkClass} font-semibold text-brand`}
                        >
                          {entry.title} 전체 보기 <span aria-hidden="true">→</span>
                        </NavLink>
                      </li>
                      {entry.groups.map((group) => (
                        <li key={group.href}>
                          <NavLink
                            to={group.href}
                            end
                            onClick={onNavigate}
                            className={`${productGroupLinkClass} ${group.href === current?.group?.href ? "bg-brand-soft font-semibold text-brand" : "text-ink"}`}
                          >
                            {group.title}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function DesktopProductNavigation({
  item,
  pathname,
  active,
}: {
  item: NavItem;
  pathname: string;
  active: boolean;
}) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="flex items-center self-stretch"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) {
          setOpen(false);
        }
      }}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible")) {
          setOpen(true);
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className={`relative flex items-center px-1 ${active || open ? "text-brand" : "text-ink"}`}>
        <NavLink
          to={item.path}
          end
          onClick={() => setOpen(false)}
          className="py-2 pl-2.5 pr-1 text-[0.875rem] font-medium hover:text-brand"
        >
          {item.label}
        </NavLink>
        <button
          ref={toggleRef}
          type="button"
          aria-label={`${item.label} 하위 메뉴 ${open ? "닫기" : "열기"}`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="flex h-9 w-7 items-center justify-center rounded-sq hover:bg-brand-soft hover:text-brand"
        >
          <Chevron expanded={open} />
        </button>
        {active && <span aria-hidden="true" className="pointer-events-none absolute inset-x-3 -bottom-px h-0.5 bg-brand" />}
      </div>

      <div
        id={panelId}
        aria-label="제품 소개 하위 메뉴"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-108px)] overflow-y-auto border-y border-line bg-paper shadow-[0_12px_28px_rgba(14,27,51,0.14)]"
      >
        {open && (
          <Container className="py-6">
            <ProductCollectionMenu pathname={pathname} onNavigate={() => setOpen(false)} />
          </Container>
        )}
      </div>
    </div>
  );
}

export function MobileProductNavigation({
  label,
  pathname,
  active,
  onNavigate,
}: {
  label: string;
  pathname: string;
  active: boolean;
  onNavigate: () => void;
}) {
  const panelId = useId();
  const [open, setOpen] = useState(active);

  return (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between py-3.5 text-left text-[0.9375rem] ${active ? "font-semibold text-brand" : "text-ink"}`}
      >
        {label} <Chevron expanded={open} />
      </button>
      <div id={panelId} hidden={!open} className="mb-4">
        {open && (
          <>
            <NavLink to={productsPath} end onClick={onNavigate} className="mb-2 block py-2.5 text-sm font-semibold text-brand hover:underline">
              전체 제품 보기 <span aria-hidden="true">→</span>
            </NavLink>
            <ProductCollectionMenu pathname={pathname} onNavigate={onNavigate} />
          </>
        )}
      </div>
    </div>
  );
}
