"use server";

import {
  mealSchema,
  MealSchema,
} from "@/app/(dashboard)/client/_types/meal-schema";
import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";
import { toNumberSafe } from "@/lib/utils";

const createMeal = async (data: MealSchema) => {
  await executeActions({
    actionFn: async () => {
      const validatedData = mealSchema.parse(data);

      const meal = await db.meal.create({
        data: {
          userId: toNumberSafe(validatedData.userId),
          dateTime: validatedData.dateTime,
        },
      });

      await Promise.all(
        validatedData.mealFoods.map(async (food) => {
          await db.mealFood.create({
            data: {
              mealId: meal.id,
              foodId: toNumberSafe(food.foodId),
              amount: toNumberSafe(food.amount),
              servingUnitId: toNumberSafe(food.servingUnitId),
              userId: toNumberSafe(validatedData.userId),
            },
          });
        })
      );
    },
  });
};

const updateMeal = async (data: MealSchema) => {
  await executeActions({
    actionFn: async () => {
      const validatedData = mealSchema.parse(data);
      if (validatedData.action === "update") {
        await db.meal.update({
          where: { id: validatedData.id },
          data: {
            dateTime: validatedData.dateTime,
          },
        });

        await db.mealFood.deleteMany({
          where: { mealId: validatedData.id },
        });

        await Promise.all(
          validatedData.mealFoods.map(async (food) => {
            await db.mealFood.create({
              data: {
                mealId: validatedData.id,
                foodId: toNumberSafe(food.foodId),
                servingUnitId: toNumberSafe(food.servingUnitId),
                amount: toNumberSafe(food.amount),
                userId: toNumberSafe(validatedData.userId),
              },
            });
          })
        );
      }
    },
  });
};

const deleteMeal = async (id: number) => {
  await executeActions({
    actionFn: async () => {
      await db.mealFood.deleteMany({
        where: { mealId: id },
      });

      await db.meal.delete({ where: { id } });
    },
  });
};

export { createMeal, deleteMeal, updateMeal };
