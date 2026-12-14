import navigation from "./product-navigation.json";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductLink {
  title: string;
  href: string;
  subtitle?: string;
  image?: ProductImage;
  status?: "new" | "close";
}

export interface ProductGroup extends ProductLink {
  products: ProductLink[];
}

export interface ProductCollection extends ProductLink {
  groups: ProductGroup[];
}

export interface ProductFaq {
  id: number;
  question: string;
  answer: string;
  type?: string;
  product?: string;
}

export type ProductSection =
  | { kind: "content"; title: string; html: string; mobileHtml?: string }
  | { kind: "products" | "related" | "downloads"; title: string }
  | { kind: "faq"; title: string; items: ProductFaq[]; total: number };

export interface ProductPage {
  path: string;
  label: string;
  title: string;
  subtitle?: string;
  intro?: string;
  image?: ProductImage;
  thumbnail?: ProductImage;
  status?: ProductLink["status"];
  parents: ProductLink[];
  related: ProductLink[];
  sections: ProductSection[];
  source: string;
  downloadUrl: string;
}

export const productsPath = "/products";
export const powerDistributionPath = "/products/power-distribution";
export const productDivisions = navigation.divisions as { title: string; collections: ProductCollection[] }[];
export const productCollections = productDivisions.flatMap(({ collections }) => collections);
export const productCategoryCards = productCollections.find(({ href }) => href === powerDistributionPath)?.groups ?? [];
export const productPageTitles: Record<string, string> = navigation.titles;

export function productAsset(source: string) {
  return `${import.meta.env.BASE_URL}${source}`;
}
