"use server";

import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";

const deleteCategory = async (id: number) => {
  return await executeActions({
    actionFn: () => db.category.delete({ where: { id } }),
  });
};

export { deleteCategory };
