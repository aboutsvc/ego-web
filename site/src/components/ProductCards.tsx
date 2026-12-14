import { Link } from "react-router-dom";
import { productAsset, type ProductLink } from "../data/products";

export default function ProductCards({
  items,
  heading: Heading = "h3",
}: {
  items: ProductLink[];
  heading?: "h2" | "h3" | "h4";
}) {
  const cardClass = "group flex h-full flex-col overflow-hidden border border-line bg-paper transition-colors hover:border-brand";
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ title, subtitle, href, image, status }) => {
        const content = (
          <>
            {image && (
              <div className="flex aspect-[16/10] items-center justify-center border-b border-line bg-surface p-4">
                <img
                  src={productAsset(image.src)}
                  alt={image.alt}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
            )}
            <div className="flex flex-1 items-center justify-between gap-4 p-5">
              <div>
                {status && (
                  <p className="mb-1 text-xs font-semibold text-brand">{status === "new" ? "신제품" : "단종"}</p>
                )}
                <Heading className="text-base font-bold text-ink group-hover:text-brand">{title}</Heading>
                {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
              </div>
              <span className="shrink-0 text-brand" aria-hidden="true">
                {href.startsWith("/") ? "→" : "↗"}
              </span>
            </div>
          </>
        );

        return (
          <li key={`${href}-${title}`}>
            {href.startsWith("/") ? (
              <Link to={href} className={cardClass}>{content}</Link>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {content}
                <span className="sr-only"> (새 탭)</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
