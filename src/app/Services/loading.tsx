import Skeleton from '../components/Skeleton';

export default function Loading() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">
        <Skeleton width="w-20" height="h-3" className="mb-6" />
        <Skeleton width="w-48" height="h-10" className="mb-4" />
        <Skeleton width="w-80" height="h-5" className="mb-14" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl p-6 space-y-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <Skeleton width="w-8" height="h-8" className="rounded-lg" />
              <Skeleton width="w-3/4" height="h-5" />
              <Skeleton width="w-full" height="h-16" className="rounded-lg" />
              <div className="space-y-2">
                {[1,2,3].map(j => <Skeleton key={j} width="w-full" height="h-3" />)}
              </div>
            </div>
          ))}
        </div>
        <Skeleton width="w-full" height="h-40" className="rounded-2xl mt-8" />
      </div>
    </div>
  );
}
