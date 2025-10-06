import {
  foodFiltersDefaultValues,
  FoodFiltersSchema,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/filter-schema";
import { createStore } from "@/lib/create-store";

type State = {
  selectedFoodId: number | null;
  foodDialogOpen: boolean;
  foodFilters: FoodFiltersSchema;
  foodFiltersDrawerOpen: boolean;
};

type Actions = {
  updateSelectedFoodId: (id: State["selectedFoodId"]) => void;
  updateFoodDialogOpen: (is: State["foodDialogOpen"]) => void;
  updateFoodFilters: (filters: State["foodFilters"]) => void;
  updateFoodFiltersDrawerOpen: (is: State["foodFiltersDrawerOpen"]) => void;
  updateFoodFiltersPage: (action: "next" | "prev" | number) => void;
  updateFoodFiltersSearchTerm: (
    str: State["foodFilters"]["searchTerm"]
  ) => void;
  updateFoodFiltersPageSize: (size: State["foodFilters"]["pageSize"]) => void;
};

type Store = State & Actions;

const useFoodsStore = createStore<Store>(
  (set) => ({
    selectedFoodId: null,
    foodDialogOpen: false,
    foodFilters: foodFiltersDefaultValues,
    foodFiltersDrawerOpen: false,

    updateSelectedFoodId: (id) =>
      set((state) => {
        state.selectedFoodId = id;
      }),

    updateFoodDialogOpen: (is) =>
      set((state) => {
        state.foodDialogOpen = is;
      }),

    updateFoodFilters: (filters) =>
      set((state) => {
        state.foodFilters = filters;
      }),

    updateFoodFiltersDrawerOpen: (is) =>
      set((state) => {
        state.foodFiltersDrawerOpen = is;
      }),

    updateFoodFiltersPage: (action) =>
      set((state) => {
        const currentPage = state.foodFilters.page;
        let newPage = currentPage;

        if (action === "next") {
          newPage = currentPage + 1;
        } else if (action === "prev") {
          newPage = Math.max(currentPage - 1, 1);
        } else if (typeof action === "number") {
          newPage = action;
        }
        console.log("New Page:", newPage);

        state.foodFilters.page = newPage;
        // return {
        //   foodFilters: {
        //     ...state.foodFilters,
        //     page: newPage,
        //   },
        // };
      }),

    updateFoodFiltersSearchTerm: (searchTerm) =>
      set((state) => {
        state.foodFilters.searchTerm = searchTerm;
      }),
    updateFoodFiltersPageSize: (pageSize) =>
      set((state) => {
        state.foodFilters.page = 1
        state.foodFilters.pageSize = pageSize;
      }),
  }),
  {
    name: "foods-store",
    excludeFromPersist: ["foodFilters"],
  }
);

export { useFoodsStore };
