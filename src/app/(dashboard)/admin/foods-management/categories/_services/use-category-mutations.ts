import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategory } from "./category-mutatuions";
import { toast } from "sonner";

const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      toast.success("category successfully deleted.");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
};

export { useDeleteCategory };
