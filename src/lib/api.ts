const DEFAULT_API_URL = 'http://localhost:8347';

export function getApiUrl(path: string): string {
  const base = (process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL).replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;

  return `${base}${normalized}`;
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(getApiUrl(path));

  if (!response.ok) {
    throw new Error(`${path} failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function apiGetOrNull<T>(path: string): Promise<T | null> {
  const response = await fetch(getApiUrl(path));

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`${path} failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}
