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
  parents: ProductLink[];
  children: ProductLink[];
  related: ProductLink[];
  sections: ProductSection[];
  source: string;
  downloadUrl: string;
}

export const productsPath = "/products";
export const productCategoryCards: ProductLink[] = navigation.categories;
export const productPageTitles: Record<string, string> = navigation.titles;

export function productAsset(source: string) {
  return `${import.meta.env.BASE_URL}${source}`;
}
