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

export interface ProductGroup extends ProductLink {
  products: ProductLink[];
}

export interface ProductCollection {
  title: string;
  href: string;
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
  parents: ProductLink[];
  related: ProductLink[];
  sections: ProductSection[];
  source: string;
  downloadUrl: string;
}

export const productsPath = "/products";
export const productDivisions: { title: string; collections: ProductCollection[] }[] = navigation.divisions;
export const productCollections = productDivisions.flatMap(({ collections }) => collections);
export const productCategoryCards = productCollections.find(({ href }) => href === productsPath)?.groups ?? [];
export const productPageTitles: Record<string, string> = navigation.titles;

export function productAsset(source: string) {
  return `${import.meta.env.BASE_URL}${source}`;
}
