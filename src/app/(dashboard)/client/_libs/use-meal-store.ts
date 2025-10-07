import {
  mealFiltersDefaultValues,
  MealFiltersSchema,
} from "@/app/(dashboard)/client/_types/meal-filter";
import { createStore } from "@/lib/create-store";

type State = {
  selectedMealId: number | null;
  mealDialogOpen: boolean;
  mealFilters: MealFiltersSchema;
};

type Actions = {
  updateSelectedMealId: (id: State["selectedMealId"]) => void;
  updateMealDialogOpen: (is: State["mealDialogOpen"]) => void;
  updateMealFilters: (filters: State["mealFilters"]) => void;
};

type Store = State & Actions;

const useMealsStore = createStore<Store>(
  (set) => ({
    selectedMealId: null,
    mealDialogOpen: false,
    mealFilters: mealFiltersDefaultValues,

    updateSelectedMealId: (id) =>
      set((state) => {
        state.selectedMealId = id;
      }),
    updateMealDialogOpen: (is) =>
      set((state) => {
        state.mealDialogOpen = is;
      }),
    updateMealFilters: (filters) =>
      set((state) => {
        state.mealFilters = filters;
      }),
  }),
  {
    name: "meals-store",
  }
);

export { useMealsStore };
