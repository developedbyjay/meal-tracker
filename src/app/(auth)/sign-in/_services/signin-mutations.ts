"use server";
import {
  signInSchema,
  SignInSchema,
} from "@/app/(auth)/sign-in/_types/sigin-schema"; 
import { signIn as nextAuthSignIn, signOut as authSignOut } from "@/lib/auth";
import { executeActions } from "@/lib/execute-actions";

const signIn = async (data: SignInSchema) => {
  await executeActions({
    actionFn: async () => {
      const validatedData = signInSchema.parse(data);
      await nextAuthSignIn("credentials", validatedData);
    },
  });
};

const signOut = () => {
  return executeActions({
    actionFn: authSignOut,
  });
};

export { signIn, signOut };
