import { apiGet } from '@/lib/api';
import type { CatalogCategory } from '@/config/categories';

export async function getCategories(): Promise<CatalogCategory[]> {
  return apiGet<CatalogCategory[]>('/api/categories');
}
