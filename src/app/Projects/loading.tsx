import Skeleton from '../components/Skeleton';

export default function Loading() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">
        <Skeleton width="w-24" height="h-3" className="mb-6" />
        <Skeleton width="w-56" height="h-10" className="mb-4" />
        <Skeleton width="w-80" height="h-5" className="mb-10" />
        <div className="flex gap-2 mb-10">
          {[80, 96, 80, 72, 80].map((w, i) => (
            <Skeleton key={i} width={`w-${w}`} height="h-8" className="rounded-full flex-shrink-0" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="p-6 space-y-4">
                <div className="flex justify-between">
                  <Skeleton width="w-8" height="h-8" className="rounded-lg" />
                  <Skeleton width="w-20" height="h-6" className="rounded-full" />
                </div>
                <Skeleton width="w-3/4" height="h-5" />
                <Skeleton width="w-full" height="h-16" className="rounded-lg" />
                <div className="space-y-2">
                  {[1,2,3].map(j => <Skeleton key={j} width="w-full" height="h-3" />)}
                </div>
                <div className="flex gap-1.5">
                  {[1,2,3].map(j => <Skeleton key={j} width="w-16" height="h-6" className="rounded-full" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
