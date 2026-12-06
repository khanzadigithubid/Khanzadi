import Skeleton from '../components/Skeleton';

export default function Loading() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="space-y-6">
            <Skeleton width="w-48" height="h-7" className="rounded-full" />
            <div className="space-y-3">
              <Skeleton width="w-full" height="h-14" className="rounded-xl" />
              <Skeleton width="w-4/5" height="h-14" className="rounded-xl" />
              <Skeleton width="w-3/5" height="h-14" className="rounded-xl" />
            </div>
            <Skeleton width="w-full" height="h-16" className="rounded-xl" />
            <div className="flex gap-3">
              <Skeleton width="w-36" height="h-11" className="rounded-full" />
              <Skeleton width="w-28" height="h-11" className="rounded-full" />
              <Skeleton width="w-9" height="h-9" className="rounded-lg" />
              <Skeleton width="w-9" height="h-9" className="rounded-lg" />
            </div>
            <div className="space-y-2">
              <Skeleton width="w-16" height="h-3" />
              <div className="flex flex-wrap gap-2">
                {[1,2,3,4,5,6,7,8].map(i => (
                  <Skeleton key={i} width="w-16" height="h-7" className="rounded-full" />
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <Skeleton width="w-80" height="h-[480px]" className="rounded-2xl" />
          </div>
        </div>
        <Skeleton width="w-full" height="h-24" className="rounded-2xl mt-8" />
      </div>
    </div>
  );
}
