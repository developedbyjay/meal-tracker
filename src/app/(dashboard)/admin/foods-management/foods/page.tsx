import { FoodCards } from "./_components/food-cards";
import { FoodFormDialog } from "./_components/food-dialog";
import { FoodFiltersDrawer } from "./_components/food-filters-drawer";

const Page = () => {
  return <div className="space-y-2">
    <div className="mb-6 flex items-center justify-between">
      <h1>Food list</h1>
      <FoodFormDialog/>
    </div>
    <FoodFiltersDrawer />
    <FoodCards/>
  </div>
};

export default Page;
