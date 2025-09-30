"use-server";

import db from "@/lib/db";

const getCategories = async () => {
  // Simulate fetching categories from a database or API
  return await db.category.findMany();
};

export { getCategories };
