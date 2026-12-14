import { useEffect, useId, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { productCollections, productDivisions, productsPath, type ProductCollection, type ProductGroup } from "../data/products";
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
  return { collection: productCollections[0], group: undefined };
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

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-sq px-3 py-2.5 text-sm hover:bg-brand-soft hover:text-brand ${
    isActive ? "bg-brand-soft font-semibold text-brand" : "text-ink"
  }`;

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
  const linksId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState(() => getSelection(pathname));
  const { collection } = selection;
  const group = selection.group ?? collection.groups[0];

  function openMenu() {
    if (!open) setSelection(getSelection(pathname));
    setOpen(true);
  }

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
        if (event.pointerType === "mouse") openMenu();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) {
          setOpen(false);
        }
      }}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible")) {
          openMenu();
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
          onClick={() => {
            if (open) setOpen(false);
            else openMenu();
          }}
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
        <Container className="py-6">
          {productCollections.length > 1 && (
            <div className="mb-4 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-4">
              {productDivisions.map((division) => (
                <div key={division.title} className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-muted">{division.title}</span>
                  {division.collections.map((entry) => (
                    <button
                      key={entry.href}
                      type="button"
                      aria-pressed={entry.href === collection.href}
                      onClick={() => setSelection({ collection: entry, group: undefined })}
                      className="rounded-sq px-3 py-2 text-sm hover:bg-brand-soft aria-pressed:bg-brand-soft aria-pressed:font-semibold aria-pressed:text-brand"
                    >
                      {entry.title}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}

          <NavLink
            to={collection.href}
            end
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-brand hover:underline"
          >
            {collection.title} 전체 보기 <span aria-hidden="true">→</span>
          </NavLink>

          <div className="mt-3 grid grid-cols-[minmax(13rem,1fr)_minmax(0,3fr)] divide-x divide-line border border-line">
            <ul aria-label="제품군" className="space-y-1 bg-surface p-3">
              {collection.groups.map((entry) => (
                <li key={entry.href}>
                  {entry.products.length ? (
                    <button
                      type="button"
                      aria-pressed={entry.href === group?.href}
                      aria-controls={linksId}
                      onClick={() => setSelection({ collection, group: entry })}
                      onMouseEnter={() => setSelection({ collection, group: entry })}
                      className="flex w-full items-center justify-between gap-2 rounded-sq px-3 py-2.5 text-left text-sm hover:bg-brand-soft aria-pressed:bg-brand-soft aria-pressed:font-semibold aria-pressed:text-brand"
                    >
                      {entry.title} <span aria-hidden="true">›</span>
                    </button>
                  ) : (
                    <NavLink to={entry.href} end className={desktopLinkClass} onClick={() => setOpen(false)}>
                      {entry.title} <span aria-hidden="true" className="float-right">→</span>
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <div id={linksId} className="min-w-0 px-6 py-4">
              {group && (
                <>
                  <h2 className="text-base font-bold text-ink">{group.title}</h2>
                  <NavLink
                    to={group.href}
                    end
                    onClick={() => setOpen(false)}
                    className="mt-1 inline-block py-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    {group.title} {group.products.length ? "목록 보기" : "보기"} <span aria-hidden="true">→</span>
                  </NavLink>
                  {group.products.length > 0 && (
                    <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5 border-t border-line pt-2">
                      {group.products.map((product) => (
                        <li key={product.href}>
                          <NavLink to={product.href} end className={desktopLinkClass} onClick={() => setOpen(false)}>
                            {product.title}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

function MobileProductCollection({
  collection,
  initialGroup,
  onNavigate,
}: {
  collection: ProductCollection;
  initialGroup?: ProductGroup;
  onNavigate: () => void;
}) {
  const listId = useId();
  const [expandedGroup, setExpandedGroup] = useState(initialGroup?.href);
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 text-sm hover:text-brand ${isActive ? "font-semibold text-brand" : "text-ink"}`;

  return (
    <>
      <NavLink to={collection.href} end onClick={onNavigate} className="block py-2.5 text-sm font-semibold text-brand hover:underline">
        {collection.title} 전체 보기 <span aria-hidden="true">→</span>
      </NavLink>
      <ul className="divide-y divide-line border-y border-line">
        {collection.groups.map((group, index) => {
          const expanded = group.href === expandedGroup;
          const groupId = `${listId}-${index}`;
          return (
            <li key={group.href}>
              {group.products.length ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={groupId}
                    onClick={() => setExpandedGroup(expanded ? undefined : group.href)}
                    className={`flex w-full items-center justify-between gap-2 py-2.5 text-left text-sm font-medium ${expanded ? "text-brand" : "text-ink"}`}
                  >
                    {group.title} <Chevron expanded={expanded} />
                  </button>
                  <ul id={groupId} hidden={!expanded} className="mb-2 border-l border-line bg-paper pl-3">
                    <li>
                      <NavLink to={group.href} end onClick={onNavigate} className={linkClass}>
                        {group.title} 목록 보기
                      </NavLink>
                    </li>
                    {group.products.map((product) => (
                      <li key={product.href}>
                        <NavLink to={product.href} end onClick={onNavigate} className={linkClass}>
                          {product.title}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <NavLink to={group.href} end onClick={onNavigate} className={linkClass}>
                  {group.title} <span aria-hidden="true" className="float-right">→</span>
                </NavLink>
              )}
            </li>
          );
        })}
      </ul>
    </>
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
  const current = getSelection(pathname);
  const [open, setOpen] = useState(active);
  const [collection, setCollection] = useState(current.collection);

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
      <div id={panelId} hidden={!open} className="mb-3 bg-surface px-3 pt-1">
        {productCollections.length > 1 && (
          <div className="border-b border-line py-2">
            <NavLink to={productsPath} end onClick={onNavigate} className="block py-2 text-sm font-semibold text-brand hover:underline">
              전체 제품 보기 <span aria-hidden="true">→</span>
            </NavLink>
            {productDivisions.map((division) => (
              <div key={division.title} className="py-1">
                <p className="text-xs font-semibold text-muted">{division.title}</p>
                {division.collections.map((entry) => (
                  <button
                    key={entry.href}
                    type="button"
                    aria-pressed={entry.href === collection.href}
                    onClick={() => setCollection(entry)}
                    className="mt-1 block rounded-sq px-2 py-1.5 text-left text-sm aria-pressed:bg-brand-soft aria-pressed:font-semibold aria-pressed:text-brand"
                  >
                    {entry.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
        <MobileProductCollection
          key={collection.href}
          collection={collection}
          initialGroup={collection.href === current.collection.href ? current.group : undefined}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}
