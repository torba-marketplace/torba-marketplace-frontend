import { apiGetOrNull } from '@/lib/api';
import type { CatalogCategoryFilters } from '@/types/catalog-filters';

export async function getCatalogFilters(
  categorySlug: string,
): Promise<CatalogCategoryFilters | null> {
  const params = new URLSearchParams({ category: categorySlug });

  return apiGetOrNull<CatalogCategoryFilters>(`/api/catalog/filters?${params}`);
}
