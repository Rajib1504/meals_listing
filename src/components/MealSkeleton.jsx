/** Skeleton cards matching the MealCard layout */
function MealSkeleton({ count = 9 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm animate-pulse">
          {/* Image area */}
          <div className="aspect-video bg-gray-100" />
          {/* Info */}
          <div className="p-4 space-y-2.5">
            <div className="h-4 bg-gray-100 rounded w-4/5" />
            <div className="h-3.5 bg-gray-100 rounded w-3/5" />
            <div className="flex gap-2 mt-3">
              <div className="h-5 w-16 bg-gray-100 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MealSkeleton;
