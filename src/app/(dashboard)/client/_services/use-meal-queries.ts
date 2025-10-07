import { useMealsStore } from "@/app/(dashboard)/client/_libs/use-meal-store";
import {
  getMeal,
  getMeals,
} from "@/app/(dashboard)/client/_services/meal-queries";
import { useQuery } from "@tanstack/react-query";

const useMeals = () => {
  const { mealFilters } = useMealsStore();
  console.log("useMeals - mealFilters:", mealFilters);

  return useQuery({
    queryKey: ["meals", mealFilters],
    queryFn: () => {
      console.log("About to call getMeals with:", mealFilters);
      return getMeals(mealFilters);
    },
  });
};

const useMeal = () => {
  const { selectedMealId } = useMealsStore();

  return useQuery({
    queryKey: ["meals", { selectedMealId }],
    queryFn: () => getMeal(selectedMealId!),
    enabled: !!selectedMealId,
  });
};

export { useMeals, useMeal };
