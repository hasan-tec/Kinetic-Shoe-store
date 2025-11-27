import CollectionGrid from '@/components/CollectionGrid';
import { Suspense } from 'react';

export const metadata = {
  title: 'Collection // KINETIC',
  description: 'Browse our full archive of heavy metal footwear.',
};

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-display text-4xl animate-pulse">LOADING ARCHIVE...</div>}>
      <CollectionGrid />
    </Suspense>
  );
}
