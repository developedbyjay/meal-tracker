"use server";

import {
  FoodSchema,
  foodSchema,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/food-schema";
import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";
import { toNumberSafe } from "@/lib/utils";

const createFood = async (data: FoodSchema) => {
  await executeActions({
    actionFn: async () => {
      const validatedData = foodSchema.parse(data);

      const food = await db.food.create({
        data: {
          name: validatedData.name,
          calories: toNumberSafe(validatedData.calories),
          carbohydrates: toNumberSafe(validatedData.carbohydrates),
          fat: toNumberSafe(validatedData.fat),
          fiber: toNumberSafe(validatedData.fiber),
          sugar: toNumberSafe(validatedData.sugar),
          protein: toNumberSafe(validatedData.protein),
          categoryId: toNumberSafe(validatedData.categoryId) || null,
        },
      });

      await Promise.all(
        validatedData.foodServingUnits.map(async (unit) => {
          await db.foodServingUnit.create({
            data: {
              foodId: food.id,
              servingUnitId: toNumberSafe(unit.foodServingUnitId),
              grams: toNumberSafe(unit.grams),
            },
          });
        })
      );
    },
  });
};

const updateFood = async (data: FoodSchema) => {
  await executeActions({
    actionFn: async () => {
      const validatedData = foodSchema.parse(data);
      if (validatedData.action === "update") {
        await db.food.update({
          where: { id: validatedData.id },
          data: {
            name: validatedData.name,
            calories: toNumberSafe(validatedData.calories),
            carbohydrates: toNumberSafe(validatedData.carbohydrates),
            fat: toNumberSafe(validatedData.fat),
            fiber: toNumberSafe(validatedData.fiber),
            sugar: toNumberSafe(validatedData.sugar),
            protein: toNumberSafe(validatedData.protein),
            categoryId: toNumberSafe(validatedData.categoryId) || null,
          },
        });

        await db.foodServingUnit.deleteMany({
          where: { foodId: validatedData.id },
        });

        await Promise.all(
          validatedData.foodServingUnits.map(async (unit) => {
            await db.foodServingUnit.create({
              data: {
                foodId: validatedData.id,
                servingUnitId: toNumberSafe(unit.foodServingUnitId),
                grams: toNumberSafe(unit.grams),
              },
            });
          })
        );
      }
    },
  });
};

const deleteFood = async (id: number) => {
  await executeActions({
    actionFn: async () => {
      await db.foodServingUnit.deleteMany({
        where: { foodId: id },
      });

      await db.food.delete({ where: { id } });
    },
  });
};

export { createFood, deleteFood, updateFood };
