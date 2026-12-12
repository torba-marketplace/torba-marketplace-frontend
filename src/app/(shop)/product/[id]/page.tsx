import { Suspense } from 'react';

import { ProductPageContent } from '@/app/(shop)/product/[id]/ProductPageContent';
import { getProductDetail } from '@/data/product-page';

async function ProductRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductDetail(id);

  return <ProductPageContent productId={id} product={product} />;
}

export default function ProductPage({ params }: PageProps<'/product/[id]'>) {
  return (
    <Suspense fallback={null}>
      <ProductRoute params={params} />
    </Suspense>
  );
}
