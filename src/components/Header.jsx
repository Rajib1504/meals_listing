/** Top header bar */
function Header({ totalItems }) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-orange-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">🍽️</span>
          <span className="font-bold text-xl text-gray-900 tracking-tight">
            Meal<span className="text-orange-500">Dish</span>
          </span>
        </div>
        {totalItems > 0 && (
          <span className="text-xs font-medium bg-orange-50 text-orange-600 border border-orange-200 px-3 py-1 rounded-full">
            {totalItems} recipes
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;
