import { useFoodsStore } from "@/app/(dashboard)/admin/foods-management/foods/_libs/use-food-store";
import {
  getFood,
  getFoods,
} from "@/app/(dashboard)/admin/foods-management/foods/_services/food-queries";
import { useQuery } from "@tanstack/react-query";

// we are subscribing only to specific parts of the store to avoid unnecessary re-renders

const useFoods = () => {
  const foodFilters = useFoodsStore(state => state.foodFilters);
  


  return useQuery({
    queryKey: ["foods", foodFilters],
    queryFn: () => getFoods(foodFilters),
  });
};

const useFood = () => {
  const selectedFoodId = useFoodsStore(state => state.selectedFoodId);


  return useQuery({
    queryKey: ["foods", { selectedFoodId }],
    queryFn: () => getFood(selectedFoodId!),
    enabled: !!selectedFoodId,
  });
};

export { useFoods, useFood };
