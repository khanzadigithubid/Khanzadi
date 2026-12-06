import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  shape?: 'rectangle' | 'circle' | 'text';
  className?: string;
}

export default function Skeleton({ width = 'w-full', height = 'h-4', shape = 'rectangle', className = '' }: SkeletonProps) {
  const shapeClass = shape === 'circle' ? 'rounded-full' : shape === 'text' ? 'rounded-md' : 'rounded-xl';
  return (
    <div
      className={`animate-pulse ${shapeClass} ${width} ${shape !== 'text' ? height : ''} ${className}`}
      style={{ background: 'rgba(255,255,255,0.06)' }}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} shape="text" width={i === lines - 1 ? 'w-3/4' : 'w-full'} />
      ))}
    </div>
  );
}

export function SkeletonCircle({ size = 'w-12 h-12', className = '' }: { size?: string; className?: string }) {
  const [w, h] = size.split(' ');
  return <Skeleton width={w} height={h} shape="circle" className={className} />;
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl p-6 ${className}`} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="space-y-4">
        <Skeleton width="w-16" height="h-16" shape="circle" className="mx-auto" />
        <Skeleton width="w-3/4" height="h-6" shape="text" className="mx-auto" />
        <SkeletonText lines={3} />
      </div>
    </div>
  );
}

export function SkeletonProject({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl overflow-hidden ${className}`} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
      <Skeleton width="w-full" height="h-48" shape="rectangle" className="rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton width="w-20" height="h-5" shape="text" />
        <Skeleton width="w-4/5" height="h-6" shape="text" />
        <SkeletonText lines={2} />
      </div>
    </div>
  );
}
