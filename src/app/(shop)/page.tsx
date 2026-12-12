import { Suspense } from 'react';

import { HomePage } from '@/components/home/HomePage';
import { getHomeFeed } from '@/data/getHomeFeed';

async function HomeFeed() {
  const feed = await getHomeFeed();

  return <HomePage feed={feed} />;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <HomeFeed />
    </Suspense>
  );
}
