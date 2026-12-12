'use server';

import { apiGet } from '@/lib/api';
import type { RelatedCard } from '@/data/product-page';

type ProductCardsResponse = {
  items: RelatedCard[];
};

export async function getProductCards(ids: string[]): Promise<RelatedCard[]> {
  const unique = [...new Set(ids.filter(Boolean))];

  if (unique.length === 0) {
    return [];
  }

  const params = new URLSearchParams();

  for (const id of unique) {
    params.append('ids', id);
  }

  const body = await apiGet<ProductCardsResponse>(`/api/products/cards?${params}`);
  const byId = new Map(body.items.map((item) => [item.id, item]));

  return unique.flatMap((id) => {
    const card = byId.get(id);

    return card ? [card] : [];
  });
}
