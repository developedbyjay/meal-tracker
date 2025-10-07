import { z } from "zod";

const mealFiltersSchema = z.object({
  dateTime: z.coerce.date().optional(),
});

type MealFiltersSchema = z.infer<typeof mealFiltersSchema>;

const mealFiltersDefaultValues: MealFiltersSchema = {
  // dateTime: new Date(), // Temporarily disabled
};

export { mealFiltersDefaultValues, mealFiltersSchema, type MealFiltersSchema };
