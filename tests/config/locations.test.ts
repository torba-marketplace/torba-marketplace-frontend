import { describe, expect, it } from 'vitest';

import {
  filterLocations,
  findLocation,
  searchLocations,
  type CityLocation,
  type LocationDirectory,
} from '@/config/locations';

function city(
  id: string,
  uk: string,
  en: string,
  regionUk: string,
  regionEn: string,
): CityLocation {
  return {
    id,
    city: { uk, en },
    region: { uk: regionUk, en: regionEn },
  };
}

const kyiv = city('kyiv', 'Київ', 'Kyiv', 'Київська область', 'Kyiv region');
const boyarka = city('boyarka', 'Боярка', 'Boyarka', 'Київська область', 'Kyiv region');
const kryvyiRih = city(
  'kryvyi-rih',
  'Кривий Ріг',
  'Kryvyi Rih',
  'Дніпропетровська область',
  'Dnipropetrovsk region',
);
const lviv = city('lviv', 'Львів', 'Lviv', 'Львівська область', 'Lviv region');
const odesa = city('odesa', 'Одеса', 'Odesa', 'Одеська область', 'Odesa region');

const directory: LocationDirectory = {
  defaultLocationId: 'kyiv',
  popular: [kryvyiRih, boyarka],
  locations: [kyiv, boyarka, kryvyiRih, lviv, odesa],
};

describe('filterLocations', () => {
  it('returns all locations when the query is empty', () => {
    expect(filterLocations(directory.popular, '  ', 'uk')).toHaveLength(directory.popular.length);
  });

  it('matches city names in the active locale', () => {
    const result = filterLocations(directory.popular, 'боярка', 'uk');
    expect(result.map((item) => item.id)).toEqual(['boyarka']);
  });

  it('matches region names', () => {
    const result = filterLocations(directory.popular, 'київська', 'uk');
    expect(result.map((item) => item.id)).toEqual(['boyarka']);
  });
});

describe('searchLocations', () => {
  it('shows popular cities until the user types', () => {
    expect(searchLocations(directory, '  ', 'uk').map((item) => item.id)).toEqual([
      'kryvyi-rih',
      'boyarka',
    ]);
  });

  it('finds cities outside the popular list', () => {
    expect(searchLocations(directory, 'львів', 'uk').map((item) => item.id)).toContain('lviv');
    expect(searchLocations(directory, 'odesa', 'en').map((item) => item.id)).toEqual(['odesa']);
  });

  it('finds Kyiv even though it is not in the popular list', () => {
    expect(searchLocations(directory, 'київ', 'uk').map((item) => item.id)).toContain('kyiv');
  });
});

describe('findLocation', () => {
  it('returns the requested city', () => {
    expect(findLocation(directory, 'odesa').id).toBe('odesa');
  });

  it('falls back to the default city', () => {
    expect(findLocation(directory, 'missing').id).toBe('kyiv');
  });
});
