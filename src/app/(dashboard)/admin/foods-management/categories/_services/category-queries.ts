"use server";

import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";
import { CategorySchema } from "../_types/category-schema";

const getCategories = async () => {
  return await executeActions({
    actionFn: () => db.category.findMany(),
  });
};

const getCategory = async (id: number): Promise<CategorySchema> => {
  const response = await executeActions({
    actionFn: () => db.category.findFirst({ where: { id } }),
  });

  return {
    action: "update",
    name: response?.name || "",
    id: response?.id || 0,
  };
};

export { getCategories, getCategory };
