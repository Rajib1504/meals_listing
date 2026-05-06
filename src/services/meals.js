import api from "./api";

const mealService = {
  /** Fetch paginated meals list */
  async getMeals(page = 1, limit = 9) {
    const { data } = await api.get("/", { params: { page, limit } });
    if (data.success) {
      const { data: meals, totalPages, totalItems } = data.data;
      return { meals, totalPages, totalItems };
    }
    return { meals: [], totalPages: 0, totalItems: 0 };
  },
};

/** Parse ingredient+measure pairs from a raw meal object (up to 20 slots) */
export function parseIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure    = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      list.push({ ingredient: ingredient.trim(), measure: (measure || "").trim() });
    }
  }
  return list;
}

export default mealService;
