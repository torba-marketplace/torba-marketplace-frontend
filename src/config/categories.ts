import type { LocalizedText } from '@/lib/localized';

export type CatalogLink = {
  slug: string;
  name: LocalizedText;
};

export type CatalogCategory = CatalogLink & {
  children: CatalogLink[];
};

export const featuredCategorySlugs = [
  'furniture',
  'electronics',
  'lighting',
  'power',
  'clothing',
  'garden',
] as const;

export function categoryHref(categorySlug: string, childSlug?: string): string {
  const params = new URLSearchParams({ category: categorySlug });

  if (childSlug) {
    params.set('sub', childSlug);
  }

  return `/catalog?${params.toString()}`;
}

export function featuredCategories(categories: CatalogCategory[]): CatalogCategory[] {
  return featuredCategorySlugs.flatMap((slug) => {
    const category = categories.find((item) => item.slug === slug);

    return category ? [category] : [];
  });
}
