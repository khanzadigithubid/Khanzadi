import Skeleton, { SkeletonText } from '../components/Skeleton';

export default function Loading() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">
        <Skeleton width="w-24" height="h-3" className="mb-6" />
        <Skeleton width="w-64" height="h-10" className="mb-4" />
        <Skeleton width="w-48" height="h-5" className="mb-10" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 mb-12">
          <div className="space-y-4">
            <SkeletonText lines={4} />
            <div className="flex gap-2">
              {[1,2,3].map(i => <Skeleton key={i} width="w-32" height="h-8" className="rounded-full" />)}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[1,2,3].map(i => <Skeleton key={i} width="w-full" height="h-24" className="rounded-2xl" />)}
            </div>
          </div>
          <Skeleton width="w-full" height="h-96" className="rounded-2xl" />
        </div>
        <div className="space-y-4">
          {[1,2,3,4].map(i => <Skeleton key={i} width="w-full" height="h-48" className="rounded-2xl" />)}
        </div>
      </div>
    </div>
  );
}
