import { Suspense } from 'react';

import { ShopShell } from '@/components/layout/ShopShell';

export default function ShopLayout({ children }: LayoutProps<'/'>) {
  return (
    <Suspense fallback={null}>
      <ShopShell>{children}</ShopShell>
    </Suspense>
  );
}
