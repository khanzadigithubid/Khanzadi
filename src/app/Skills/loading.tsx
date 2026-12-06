import Skeleton from '../components/Skeleton';

export default function Loading() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">
        <Skeleton width="w-24" height="h-3" className="mb-6" />
        <Skeleton width="w-56" height="h-10" className="mb-4" />
        <Skeleton width="w-80" height="h-5" className="mb-14" />
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          <div className="flex lg:flex-col gap-2">
            {[1,2,3,4,5].map(i => <Skeleton key={i} width="w-full" height="h-11" className="rounded-xl" />)}
          </div>
          <div className="rounded-2xl p-8 space-y-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <Skeleton width="w-32" height="h-5" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between">
                  <Skeleton width="w-28" height="h-4" />
                  <Skeleton width="w-20" height="h-4" />
                </div>
                <Skeleton width="w-full" height="h-1.5" className="rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
