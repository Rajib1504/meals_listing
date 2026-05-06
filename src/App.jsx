import "./index.css";
import useMeals from "./hooks/useMeals";
import Header from "./components/Header";
import MealCard from "./components/MealCard";
import MealDrawer from "./components/MealDrawer";
import MealSkeleton from "./components/MealSkeleton";
import Pagination from "./components/Pagination";

function App() {
  const {
    meals, loading, error, page,
    totalPages, totalItems, goToPage,
    selected, setSelected, retry,
  } = useMeals(9);

  const start = (page - 1) * 9 + 1;
  const end   = Math.min(page * 9, totalItems);

  return (
    <div className="min-h-dvh flex flex-col bg-orange-50/40" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Header totalItems={totalItems} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-8">

        {/* Page title */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            🍴 All Recipes
          </h1>
          {!loading && totalItems > 0 && (
            <p className="text-sm text-gray-400 mt-1" aria-live="polite">
              Showing {start}–{end} of {totalItems} meals
            </p>
          )}
        </div>

        {/* Error state */}
        {error ? (
          <div className="flex flex-col items-center gap-4 py-24 text-center" role="alert">
            <span className="text-5xl">😵</span>
            <p className="text-gray-700 font-medium">{error}</p>
            <button
              id="retry-btn"
              onClick={retry}
              className="px-6 py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-semibold text-sm rounded-full transition-colors"
            >
              Try Again
            </button>
          </div>

        ) : loading ? (
          <MealSkeleton count={9} />

        ) : meals.length === 0 ? (
          <p className="py-24 text-center text-gray-400">No meals found.</p>

        ) : (
          <ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            style={{ listStyle: "none" }}
            aria-label="Meals list"
          >
            {meals.map((meal) => (
              <li key={meal.id}>
                <MealCard meal={meal} onClick={setSelected} />
              </li>
            ))}
          </ul>
        )}

        {/* Pagination */}
        {!error && !loading && totalPages > 1 && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
            <p className="text-xs text-gray-400">Page {page} of {totalPages}</p>
          </div>
        )}
      </main>

      {/* Recipe detail drawer */}
      {selected && (
        <MealDrawer meal={selected} onClose={() => setSelected(null)} />
      )}

      <footer className="border-t border-orange-100 py-5 text-center text-xs text-gray-400">
        Powered by{" "}
        <a href="https://freeapi.app" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-600 font-medium">
          FreeAPI.app
        </a>{" "}
        · Chai Code Cohort 2026
      </footer>
    </div>
  );
}

export default App;
