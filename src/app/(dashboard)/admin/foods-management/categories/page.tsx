import { CategoryCards } from "./_components/category-cards";
import { CategoryFormDialog } from "./_components/category-form-dialog";

const Page = () => {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Categories List</h2>
        <CategoryFormDialog smallTrigger={false} />
      </div>
      <CategoryCards />
    </>
  );
};

export default Page;
