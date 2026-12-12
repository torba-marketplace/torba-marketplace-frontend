import { apiGet } from '@/lib/api';
import type { HomeFeed } from '@/types/home';

export async function getHomeFeed(): Promise<HomeFeed> {
  return apiGet<HomeFeed>('/api/home');
}
