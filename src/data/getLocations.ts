import { apiGet } from '@/lib/api';
import type { LocationDirectory } from '@/config/locations';

export async function getLocations(): Promise<LocationDirectory> {
  return apiGet<LocationDirectory>('/api/locations');
}
