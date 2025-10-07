"use server";

import {
  mealFiltersSchema,
  MealFiltersSchema,
} from "@/app/(dashboard)/client/_types/meal-filter";
import { MealSchema } from "@/app/(dashboard)/client/_types/meal-schema";
import { auth } from "@/lib/auth";
import db from "@/lib/db";
import { toStringSafe } from "@/lib/utils";
import { Prisma } from "$/generated/prisma";

const getMeals = async (filters: MealFiltersSchema) => {
  console.log("=== getMeals called ===");
  const validatedFilters = mealFiltersSchema.parse(filters);
  console.log("Validated filters:", validatedFilters);

  const session = await auth();
  console.log("Session user ID:", session?.user?.id);

  const { dateTime } = validatedFilters || {};
  console.log("DateTime from filters:", dateTime);

  const where: Prisma.MealWhereInput = {};

  if (dateTime !== undefined) {
    const startDate = new Date(dateTime);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(dateTime);
    endDate.setHours(23, 59, 59, 999);
    where.dateTime = {
      gte: startDate,
      lte: endDate,
    };
    console.log("Date filter applied:", { startDate, endDate });
  }

  if (session?.user?.id) {
    where.userId = {
      equals: +session.user.id,
    };
    console.log("User filter applied:", +session.user.id);
  }

  console.log("Final where clause:", JSON.stringify(where, null, 2));

  const data = await db.meal.findMany({
    where,
    orderBy: { dateTime: "desc" },
    include: {
      mealFood: {
        include: {
          food: true,
          servingUnit: true,
        },
      },
    },
  });

  console.log("Found meals:", data.length);
  console.log("Meal data:", JSON.stringify(data, null, 2));
  console.log(
    "First meal structure:",
    data[0] ? Object.keys(data[0]) : "No meals"
  );
  return data;
};

const getMeal = async (id: number): Promise<MealSchema | null> => {
  const res = await db.meal.findFirst({
    where: { id },
    include: {
      mealFood: true,
    },
  });

  if (!res) return null;

  return {
    action: "update" as const,
    id,
    dateTime: res.dateTime,
    userId: toStringSafe(res.userId),
    mealFoods:
      res.mealFood.map((item) => ({
        foodId: toStringSafe(item.foodId),
        amount: toStringSafe(item.amount),
        servingUnitId: toStringSafe(item.servingUnitId),
      })) ?? [],
  };
};

export { getMeal, getMeals };
