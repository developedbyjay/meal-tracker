import { signIn, signOut } from "@/app/(auth)/sign-in/_services/signin-mutations";
import { SignInSchema } from "@/app/(auth)/sign-in/_types/sigin-schema";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const useSignIn = () => {
  return useMutation({
    mutationFn: async (data: SignInSchema) => {
      await signIn(data);
    },
  });
};

const useSignOut = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      router.push("/sign-in");
    },
  });
};

export { useSignIn, useSignOut };
