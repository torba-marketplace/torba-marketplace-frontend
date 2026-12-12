import { apiGetOrNull } from '@/lib/api';
import type { LocalizedText } from '@/lib/localized';
import type { Money, ProductBadge } from '@/types/home';

export type ProductSpec = {
  label: LocalizedText;
  value: LocalizedText;
};

export type RelatedCard = {
  id: string;
  title: string;
  category: LocalizedText;
  availability: LocalizedText;
  inStock: boolean;
  price: Money;
  oldPrice?: Money;
  imageUrl: string;
  badge?: ProductBadge;
  sellerName: string;
};

export type ProductSeller = {
  id: string;
  name: string;
  avatarUrl?: string;
  verified: boolean;
  meta?: LocalizedText;
  sold?: LocalizedText;
  dispatch?: LocalizedText;
};

export type ProductDetail = {
  id: string;
  brand: string;
  title: LocalizedText;
  variant?: LocalizedText;
  badge?: ProductBadge;
  availability: LocalizedText;
  inStock: boolean;
  deliveryPromise?: {
    prefix: LocalizedText;
    emphasis: LocalizedText;
    suffix: LocalizedText;
  };
  price: Money;
  oldPrice?: Money;
  images: string[];
  category: LocalizedText;
  categorySlug: string;
  seller: ProductSeller;
  delivery?: {
    free: LocalizedText;
    details: LocalizedText;
  };
  pickup?: LocalizedText;
  description?: {
    title: LocalizedText;
    lead: LocalizedText;
    rest?: LocalizedText;
  };
  specs: ProductSpec[];
  similar: RelatedCard[];
  recent: RelatedCard[];
};

export async function getProductDetail(id: string): Promise<ProductDetail | null> {
  return apiGetOrNull<ProductDetail>(`/api/products/${encodeURIComponent(id)}`);
}

export function discountPercent(price: Money, oldPrice: Money): number {
  if (oldPrice.amount <= 0) {
    return 0;
  }

  return Math.round((1 - price.amount / oldPrice.amount) * 100);
}

export function figmaMoney(amount: number): string {
  const digits = Math.round(amount).toString();
  const grouped = digits.length > 4 ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : digits;

  return `₴${grouped}`;
}
