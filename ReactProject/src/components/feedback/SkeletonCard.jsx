export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden animate-pulse">
      
      {/* Image placeholder */}
      <div className="h-56 bg-slate-200" />

      <div className="p-4 space-y-3">
        <div className="h-5 bg-slate-200 rounded w-3/4" />
        <div className="h-4 bg-slate-200 rounded w-1/2" />
        <div className="h-10 bg-slate-200 rounded-xl" />
      </div>
    </div>
  )
}