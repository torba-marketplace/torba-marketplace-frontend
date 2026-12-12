import { apiGetOrNull } from '@/lib/api';
import type { CatalogQuery } from '@/lib/catalog-query';
import type { CatalogPageSlice } from '@/lib/filter-catalog';
import type { CatalogProduct } from '@/types/catalog';

export async function getCatalogProducts(
  query: CatalogQuery,
): Promise<CatalogPageSlice<CatalogProduct> | null> {
  const params = new URLSearchParams();

  if (query.category) {
    params.set('category', query.category);
  }

  if (query.sub) {
    params.set('sub', query.sub);
  }

  if (query.min !== null) {
    params.set('min', String(query.min));
  }

  if (query.max !== null) {
    params.set('max', String(query.max));
  }

  if (query.sellers.length > 0) {
    params.set('sellers', query.sellers.join(','));
  }

  if (query.delivery.length > 0) {
    params.set('delivery', query.delivery.join(','));
  }

  params.set('page', String(query.page));
  params.set('sort', query.sort);

  return apiGetOrNull<CatalogPageSlice<CatalogProduct>>(`/api/catalog/products?${params}`);
}
