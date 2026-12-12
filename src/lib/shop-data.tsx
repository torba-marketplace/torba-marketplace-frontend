'use client';

import { createContext, useContext } from 'react';

import type { CatalogCategory } from '@/config/categories';
import type { LocationDirectory } from '@/config/locations';

type ShopData = {
  categories: CatalogCategory[];
  locations: LocationDirectory;
};

const ShopDataContext = createContext<ShopData | null>(null);

type ShopDataProviderProps = ShopData & {
  children: React.ReactNode;
};

export function ShopDataProvider({ categories, locations, children }: ShopDataProviderProps) {
  return (
    <ShopDataContext.Provider value={{ categories, locations }}>
      {children}
    </ShopDataContext.Provider>
  );
}

function useShopData(): ShopData {
  const value = useContext(ShopDataContext);

  if (!value) {
    throw new Error('ShopDataProvider is missing');
  }

  return value;
}

export function useCatalogCategories(): CatalogCategory[] {
  return useShopData().categories;
}

export function useLocations(): LocationDirectory {
  return useShopData().locations;
}

export function useHasCategory(slug: string): boolean {
  return useShopData().categories.some((item) => item.slug === slug);
}
