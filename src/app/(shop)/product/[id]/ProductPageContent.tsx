'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ProductBreadcrumbs } from '@/components/product/ProductBreadcrumbs';
import { ProductDetails } from '@/components/product/ProductDetails';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductRail } from '@/components/product/ProductRail';
import { PurchasePanel } from '@/components/product/PurchasePanel';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { getProductCards } from '@/data/getProductCards';
import type { ProductDetail, RelatedCard } from '@/data/product-page';
import { catalogHref } from '@/lib/catalog-query';
import { useHasCategory } from '@/lib/shop-data';
import { rememberProductView, useRecentProductIds } from '@/lib/shop-lists';

type ProductPageContentProps = {
  productId: string;
  product: ProductDetail | null;
};

export function ProductPageContent({ productId, product }: ProductPageContentProps) {
  const { t } = useTranslation();
  const recentIds = useRecentProductIds();
  const knownCategory = useHasCategory(product?.categorySlug ?? '');
  const idsKey = recentIds.filter((itemId) => itemId !== productId).join('\0');
  const [loadedCards, setLoadedCards] = useState<{ key: string; cards: RelatedCard[] } | null>(
    null,
  );
  const seenCards = !idsKey ? [] : loadedCards?.key === idsKey ? loadedCards.cards : [];

  useEffect(() => {
    if (product) {
      rememberProductView(productId);
    }
  }, [product, productId]);

  useEffect(() => {
    if (!idsKey) {
      return;
    }

    let cancelled = false;

    void getProductCards(idsKey.split('\0')).then((cards) => {
      if (!cancelled) {
        setLoadedCards({ key: idsKey, cards });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  if (!product) {
    return (
      <PagePlaceholder
        title={`${t('pages.product.title')} · ${productId}`}
        description={t('pages.product.description')}
      />
    );
  }

  const recentProducts = [
    ...seenCards,
    ...product.recent.filter(
      (card) => card.id !== productId && !seenCards.some((item) => item.id === card.id),
    ),
  ].slice(0, 5);
  const moreHref = catalogHref({
    category: knownCategory ? product.categorySlug : null,
    sub: null,
    min: null,
    max: null,
    sellers: [],
    delivery: [],
    page: 1,
    sort: 'recommended',
  });

  return (
    <div className="catalog-frame flex w-full flex-col gap-4 py-6 xl:gap-[30px] xl:pt-7 xl:pb-14">
      <ProductBreadcrumbs product={product} />
      <section className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-12">
        <ProductGallery product={product} />
        <PurchasePanel product={product} />
      </section>
      <ProductDetails product={product} />
      <ProductRail title={t('pages.product.similar')} href={moreHref} products={product.similar} />
      <ProductRail title={t('pages.product.recent')} href={moreHref} products={recentProducts} />
    </div>
  );
}
