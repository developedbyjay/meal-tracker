"use server";

import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";

const getCategories = async () => {
  return await executeActions({
    actionFn: () => db.category.findMany(),
  });
};

export { getCategories };
