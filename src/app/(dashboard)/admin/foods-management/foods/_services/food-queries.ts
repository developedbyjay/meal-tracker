import { PaginatedResult } from "@/lib/types/paginated-result";
import { foodFiltersSchema, FoodFiltersSchema } from "../_types/filter-schema";
import { Prisma } from "$/generated/prisma";

type FoodWithServingUnits = Prisma.FoodGetPayload<{
  include: { foodServingUnits: true; category: true };
}>;

const getFoods = async (
  filters: FoodFiltersSchema
): Promise<PaginatedResult<FoodWithServingUnits>> => {
  // sanitize and validate filters
  const validatedFilters = foodFiltersSchema.parse(filters);
  const {
    searchTerm,
    caloriesRange,
    proteinRange,
    categoryId,
    sortBy,
    sortOrder,
    page,
    pageSize,
    } = validatedFilters;
    
    const where: Prisma.FoodWhereInput = {};
    
  return {
    data: [],
    total: 0,
    page,
    pageSize,
    totalPages: 0,
  };
};
