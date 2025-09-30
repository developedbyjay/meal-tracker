import { useQuery } from "@tanstack/react-query";
import { getCategories } from "./category-queries";

const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};



export { useCategories };