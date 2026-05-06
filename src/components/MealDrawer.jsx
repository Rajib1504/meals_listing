import { useEffect } from "react";
import { parseIngredients } from "../services/meals";

/**
 * MealDrawer — slide-up panel showing full meal details.
 * Closes on backdrop click, Escape key, or close button.
 */
function MealDrawer({ meal, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    // Prevent body scroll while open
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!meal) return null;

  const {
    strMeal, strMealThumb, strCategory, strArea,
    strInstructions, strYoutube, strTags,
  } = meal;

  const ingredients = parseIngredients(meal);
  const tags = strTags ? strTags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  // Extract YouTube video ID
  const ytId = strYoutube ? strYoutube.split("v=")[1]?.split("&")[0] : null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={strMeal}
        className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-2xl max-h-[90dvh] overflow-y-auto"
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-gray-200" />
        </div>

        {/* Header with image */}
        <div className="relative">
          <img
            src={strMealThumb}
            alt={strMeal}
            className="w-full h-52 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

          {/* Close button */}
          <button
            id="drawer-close-btn"
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-white/20 backdrop-blur hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors text-lg"
            aria-label="Close"
          >
            ✕
          </button>

          {/* Title over image */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h2 className="text-white font-bold text-xl leading-tight">{strMeal}</h2>
            <div className="flex gap-2 mt-1.5 flex-wrap">
              {strCategory && (
                <span className="text-[11px] bg-orange-500 text-white px-2.5 py-0.5 rounded-full font-medium">
                  {strCategory}
                </span>
              )}
              {strArea && (
                <span className="text-[11px] bg-white/20 text-white px-2.5 py-0.5 rounded-full">
                  📍 {strArea}
                </span>
              )}
              {tags.map((tag) => (
                <span key={tag} className="text-[11px] bg-white/15 text-white px-2.5 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 py-6 space-y-6 max-w-2xl mx-auto">

          {/* Ingredients */}
          <section aria-label="Ingredients">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">
              🥕 Ingredients ({ingredients.length})
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {ingredients.map(({ ingredient, measure }, i) => (
                <li key={i} className="flex items-start gap-2 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                  <span className="text-gray-700">
                    <span className="font-medium">{ingredient}</span>
                    {measure && <span className="text-gray-400"> — {measure}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Instructions */}
          {strInstructions && (
            <section aria-label="Instructions">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">
                📋 Instructions
              </h3>
              <div className="space-y-3">
                {strInstructions
                  .split(/\r?\n/)
                  .filter((line) => line.trim())
                  .map((step, i) => (
                    <p key={i} className="text-xs text-gray-600 leading-relaxed">
                      {step.trim()}
                    </p>
                  ))}
              </div>
            </section>
          )}

          {/* YouTube link */}
          {ytId && (
            <section>
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">
                🎬 Watch on YouTube
              </h3>
              <a
                href={strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                id={`yt-link-${meal.id}`}
                className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl p-3 hover:bg-red-100 transition-colors group"
              >
                <img
                  src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                  alt="YouTube thumbnail"
                  className="w-20 h-14 rounded-lg object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-red-600 group-hover:text-red-700">
                    Watch Recipe Video ↗
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5 truncate max-w-[180px]">
                    {strYoutube}
                  </p>
                </div>
              </a>
            </section>
          )}

          <div className="pb-4" />
        </div>
      </div>
    </>
  );
}

export default MealDrawer;
