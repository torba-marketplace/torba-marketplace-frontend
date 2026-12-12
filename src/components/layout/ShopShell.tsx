import { AppShell } from '@/components/layout/AppShell';
import { getCategories } from '@/data/getCategories';
import { getLocations } from '@/data/getLocations';
import { ShopDataProvider } from '@/lib/shop-data';

type ShopShellProps = {
  children: React.ReactNode;
};

export async function ShopShell({ children }: ShopShellProps) {
  const [categories, locations] = await Promise.all([getCategories(), getLocations()]);

  return (
    <ShopDataProvider categories={categories} locations={locations}>
      <AppShell>{children}</AppShell>
    </ShopDataProvider>
  );
}
