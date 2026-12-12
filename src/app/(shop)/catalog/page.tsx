import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { CatalogPage } from '@/components/catalog/CatalogPage';
import { getCatalogFilters } from '@/data/getCatalogFilters';
import { getCatalogProducts } from '@/data/getCatalogProducts';
import { catalogHref, parseCatalogQuery, type CatalogQuery } from '@/lib/catalog-query';
import type { CatalogPageSlice } from '@/lib/filter-catalog';
import type { CatalogProduct } from '@/types/catalog';

const emptyListing: CatalogPageSlice<CatalogProduct> = {
  items: [],
  page: 1,
  pageCount: 1,
  from: 0,
  to: 0,
  total: 0,
};

function toSearchParams(raw: Record<string, string | string[] | undefined>): URLSearchParams {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === 'string') {
      params.set(key, value);
    } else if (Array.isArray(value)) {
      for (const item of value) {
        params.append(key, item);
      }
    }
  }

  return params;
}

async function CatalogListing({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = parseCatalogQuery(toSearchParams(await searchParams));

  if (!query.category) {
    redirect(catalogHref({ ...query, category: 'furniture' }));
  }

  const filters = await getCatalogFilters(query.category);
  const listing = filters ? await getCatalogProducts(query) : null;

  if (filters && listing && listing.page !== query.page) {
    redirect(catalogHref({ ...query, page: listing.page } satisfies CatalogQuery, filters.price));
  }

  return <CatalogPage filters={filters} listing={listing ?? emptyListing} />;
}

export default function Page({ searchParams }: PageProps<'/catalog'>) {
  return (
    <Suspense fallback={null}>
      <CatalogListing searchParams={searchParams} />
    </Suspense>
  );
}
