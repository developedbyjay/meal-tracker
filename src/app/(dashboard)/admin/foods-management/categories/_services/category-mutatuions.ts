"use server";

import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";
import { CategorySchema } from "../_types/category-schema";

const deleteCategory = async (id: number) => {
  return await executeActions({
    actionFn: () => db.category.delete({ where: { id } }),
  });
};

const createCategory = async (data: CategorySchema) => {
  return await executeActions({
    actionFn: () =>
      db.category.create({
        data: {
          name: data.name,
        },
      }),
  });
};

const updateCategory = async (data: CategorySchema) => {
  if (data.action === "update") {
    return await executeActions({
      actionFn: () =>
        db.category.update({
          where: { id: data.id },
          data: {
            name: data.name,
          },
        }),
    });
  }
};

export { deleteCategory, createCategory, updateCategory };
