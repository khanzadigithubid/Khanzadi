import Skeleton from '../components/Skeleton';

export default function Loading() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">
        <Skeleton width="w-20" height="h-3" className="mb-6" />
        <Skeleton width="w-64" height="h-10" className="mb-4" />
        <Skeleton width="w-80" height="h-5" className="mb-14" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="rounded-2xl p-8 space-y-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <Skeleton width="w-40" height="h-6" className="mb-2" />
            {[1,2,3].map(i => (
              <div key={i} className="space-y-1.5">
                <Skeleton width="w-20" height="h-3" />
                <Skeleton width="w-full" height="h-11" className="rounded-xl" />
              </div>
            ))}
            <div className="space-y-1.5">
              <Skeleton width="w-20" height="h-3" />
              <Skeleton width="w-full" height="h-32" className="rounded-xl" />
            </div>
            <Skeleton width="w-full" height="h-12" className="rounded-xl" />
          </div>
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <Skeleton key={i} width="w-full" height="h-24" className="rounded-2xl" />
            ))}
            <Skeleton width="w-full" height="h-44" className="rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
