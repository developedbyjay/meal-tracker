"use server";

import {
  signUpSchema,
  SignUpSchema,
} from "@/app/(auth)/sign-up/_types/signup-schema";
import db from "@/lib/db";
import { executeActions } from "@/lib/execute-actions";
import { hashPassword } from "@/lib/utils";

const signUp = async (data: SignUpSchema) => {
  await executeActions({
    actionFn: async () => {
      const validatedData = signUpSchema.parse(data);
      const hashedPassword = await hashPassword(validatedData.password);

      await db.user.create({
        data: {
          name: validatedData.name,
          email: validatedData.email,
          password: hashedPassword,
          role: "USER",
        },
      });
    },
  });
};

export { signUp };
