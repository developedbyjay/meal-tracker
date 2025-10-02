import z from "zod";

const categorySchema = z.intersection(
  z.object({
    name: z
      .string()
      .min(3, "Category name must be at least 3 characters")
      .max(50, "Category name must be at most 50 characters")
      .trim()
      .nonempty(),
  }),
  z.discriminatedUnion("action", [
    z.object({ action: z.literal("create") }),
    z.object({
      action: z.literal("update"),
      id: z.number().min(1),
    }),
  ])
);

export type CategorySchema = z.infer<typeof categorySchema>;

const categoryDefaultValues: CategorySchema = {
  name: "",
  action: "create",
};

export { categorySchema, categoryDefaultValues };
