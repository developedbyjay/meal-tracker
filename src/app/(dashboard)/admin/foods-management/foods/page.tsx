"use client";

import { FoodCards } from "./_components/food-cards";
import { FoodFormDialog } from "./_components/food-dialog";
import { FoodFiltersDrawer } from "./_components/food-filters-drawer";
import { useFoods } from "./_services/use-food-queries";

const Page = () => {
  const foodsQuery = useFoods();

  return (
    <div className="space-y-2">
      <div className="mb-6 flex items-center justify-between">
        <h1>Food list</h1>
        <FoodFormDialog />
      </div>
      <FoodFiltersDrawer foodsData={foodsQuery.data} />
      <FoodCards foodsData={foodsQuery.data} isLoading={foodsQuery.isLoading} />
    </div>
  );
};

export default Page;
