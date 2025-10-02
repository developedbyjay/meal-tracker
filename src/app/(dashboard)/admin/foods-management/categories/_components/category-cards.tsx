"use client";

import { Button } from "@/components/ui/button";
import {
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import {
  useDeleteCategory,
  useUpdateCategory,
} from "../_services/use-category-mutations";
import { useCategories } from "../_services/use-category-queries";
import { Edit, Trash } from "lucide-react";
import { alert } from "@/lib/use-global-store";

import { useCategoriesStore } from "../_libs/use-category-store";
import { CategoryCardsSkeleton } from "./category-cards-skeleton";
import { NoItemsFound } from "@/components/no-items-found";

const CategoryCards = () => {
  const { updateSelectedCategoryId, updateCategoryDialogOpen } =
    useCategoriesStore();

  const categoriesQuery = useCategories();
  const deleteCategory = useDeleteCategory();
  // const editCategory = useUpdateCategory();

  if (categoriesQuery.data?.length === 0)
    return <NoItemsFound onClick={() => updateCategoryDialogOpen(true)} />;

  return (
    <div className="grid grid-cols-1  md:grid-cols-4 gap-2">
      {categoriesQuery.isLoading ? (
        <CategoryCardsSkeleton />
      ) : (
        categoriesQuery.data?.map((item) => (
          <div
            className="bg-accent flex flex-col justify-between gap-3 rounded-lg p-6 shadow-md"
            key={item.id}
          >
            <p className="truncate">{item.name}</p>
            <div className="flex gap-1">
              <Button
                className="size-6"
                variant="ghost"
                size="icon"
                onClick={() => {
                  updateSelectedCategoryId(item.id);
                  updateCategoryDialogOpen(true);
                  // alert({
                  //   renderCustomContent: () => (
                  //       <CustomAlertContent
                  //         initialName={item.name}
                  //         handleCancel={closeAlert}
                  //         handleEdit={(name) => {
                  //           editCategory.mutate({ id: item.id, name, action: 'update' });
                  //           closeAlert();
                  //         }}
                  //       />
                  //   ),
                  // });
                }}
              >
                <Edit />
              </Button>
              <Button
                className="size-6"
                variant="ghost"
                size="icon"
                onClick={() => {
                  alert({
                    onConfirm: () => deleteCategory.mutate(item.id),
                    title: "Delete Category",
                    description: `Are you sure you want to delete ${item.name}? This action cannot be undone.`,
                    confirmLabel: "Delete",
                    cancelLabel: "Cancel",
                  });
                }}
              >
                <Trash />
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

// function CustomAlertContent({
//   handleCancel,
//   handleEdit,
//   initialName,
// }: {
//   handleCancel: () => void;
//   handleEdit: (name: string) => void;
//   initialName: string;
// }) {
//   const [name, setName] = useState(initialName);
//   return (
//     <>
//       <AlertDialogHeader>
//         <AlertDialogTitle className="text-lg font-bold">
//           Edit Category
//         </AlertDialogTitle>
//         <AlertDialogDescription>
//           Edit the name of the category below.
//         </AlertDialogDescription>
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//           }}
//         >
//           <input
//             type="text"
//             className="border p-2 rounded"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </form>
//       </AlertDialogHeader>
//       <AlertDialogFooter>
//         <AlertDialogCancel onClick={handleCancel}>Cancel</AlertDialogCancel>
//         <AlertDialogAction onClick={() => handleEdit(name)}>
//           Edit
//         </AlertDialogAction>
//       </AlertDialogFooter>
//     </>
//   );
// }

export { CategoryCards };
