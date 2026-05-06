/**
 * MealCard — image card in the grid.
 * Click opens the detail drawer.
 */
function MealCard({ meal, onClick }) {
  const { strMeal, strMealThumb, strCategory, strArea } = meal;

  return (
    <article
      id={`meal-${meal.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer"
      onClick={() => onClick(meal)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick(meal)}
      aria-label={`View recipe: ${strMeal}`}
    >
      {/* Meal image */}
      <div className="relative overflow-hidden aspect-video bg-orange-50">
        <img
          src={strMealThumb}
          alt={strMeal}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* Category chip over image */}
        {strCategory && (
          <span className="absolute top-3 left-3 text-[11px] font-semibold bg-white/90 text-orange-600 px-2.5 py-1 rounded-full shadow-sm">
            {strCategory}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h2 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 mb-2">
          {strMeal}
        </h2>
        <div className="flex items-center gap-1.5">
          {strArea && (
            <span className="text-[11px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              📍 {strArea}
            </span>
          )}
          <span className="ml-auto text-orange-400 text-xs font-medium group-hover:text-orange-500">
            View →
          </span>
        </div>
      </div>
    </article>
  );
}

export default MealCard;
