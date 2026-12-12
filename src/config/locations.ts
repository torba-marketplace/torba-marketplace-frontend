import type { LocalizedText } from '@/lib/localized';
import { localized } from '@/lib/localized';

export type CityLocation = {
  id: string;
  city: LocalizedText;
  region: LocalizedText;
};

export type LocationDirectory = {
  locations: CityLocation[];
  popular: CityLocation[];
  defaultLocationId: string;
};

function normalizeSearch(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/['’ʼ`]/g, '');
}

export function filterLocations(
  source: CityLocation[],
  query: string,
  locale: string,
): CityLocation[] {
  const needle = normalizeSearch(query);

  if (!needle) {
    return source;
  }

  return source.filter((location) => {
    const city = normalizeSearch(localized(location.city, locale));
    const regionName = normalizeSearch(localized(location.region, locale));

    return city.includes(needle) || regionName.includes(needle);
  });
}

export function searchLocations(
  directory: LocationDirectory,
  query: string,
  locale: string,
): CityLocation[] {
  if (!query.trim()) {
    return directory.popular;
  }

  return filterLocations(directory.locations, query, locale);
}

export function findLocation(directory: LocationDirectory, id: string): CityLocation {
  const match = directory.locations.find((location) => location.id === id);

  if (match) {
    return match;
  }

  const fallback = directory.locations.find(
    (location) => location.id === directory.defaultLocationId,
  );

  if (!fallback) {
    throw new Error('Default location is missing');
  }

  return fallback;
}
