'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ProductGrid } from '@/components/catalog/ProductGrid';
import { getProductCards } from '@/data/getProductCards';
import type { RelatedCard } from '@/data/product-page';
import { useFavoriteIds } from '@/lib/shop-lists';
import type { HomeProduct } from '@/types/home';

function cardToProduct(card: RelatedCard): HomeProduct {
  return {
    id: card.id,
    title: card.title,
    price: card.price,
    oldPrice: card.oldPrice,
    imageUrl: card.imageUrl,
    createdAt: '1970-01-01T00:00:00.000Z',
    badge: card.badge,
    categoryName: card.category,
    availability: card.availability,
    sellerName: card.sellerName,
  };
}

export function FavoritesPage() {
  const { t } = useTranslation();
  const ids = useFavoriteIds();
  const idsKey = ids.join('\0');
  const [loaded, setLoaded] = useState<{ key: string; products: HomeProduct[] } | null>(null);

  useEffect(() => {
    if (!idsKey) {
      return;
    }

    let cancelled = false;

    void getProductCards(idsKey.split('\0')).then((cards) => {
      if (!cancelled) {
        setLoaded({ key: idsKey, products: cards.map(cardToProduct) });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  const visible = !idsKey ? [] : loaded?.key === idsKey ? loaded.products : null;

  return (
    <section className="flex flex-col gap-6 py-6 md:py-10">
      <h1 className="text-[24px] leading-8 font-medium text-(--color-dark-800) lg:font-[family-name:var(--second-family)] lg:text-[28px] lg:leading-9 lg:font-normal">
        {t('pages.favorites.title')}
      </h1>
      {visible === null ? null : (
        <ProductGrid products={visible} emptyMessage={t('pages.favorites.empty')} />
      )}
    </section>
  );
}
