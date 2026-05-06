import { useState, useEffect, useCallback } from "react";
import mealService from "../services/meals";

function useMeals(initialLimit = 9) {
  const [meals, setMeals]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [page, setPage]             = useState(1);
  const [limit]                     = useState(initialLimit);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [selected, setSelected]     = useState(null); // meal open in drawer

  const fetchMeals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { meals, totalPages, totalItems } = await mealService.getMeals(page, limit);
      setMeals(meals);
      setTotalPages(totalPages);
      setTotalItems(totalItems);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Failed to load meals.");
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  useEffect(() => { fetchMeals(); }, [fetchMeals]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);

  const goToPage = (p) => { if (p >= 1 && p <= totalPages) setPage(p); };

  return {
    meals, loading, error, page, limit,
    totalPages, totalItems, goToPage,
    selected, setSelected, retry: fetchMeals,
  };
}

export default useMeals;
