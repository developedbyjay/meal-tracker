import { auth } from "@/lib/auth";
import { ReactNode } from "react";
import { Role } from "$/generated/prisma";
import {redirect} from 'next/navigation'


type LayoutProps = { children: ReactNode };

const Layout = async ({ children }: LayoutProps) => {
  const session = await auth();
  if (!session || !session.user) redirect("/sign-in");
  if (session.user.role === Role.USER) redirect("/client");



  return <div className="mx-auto max-w-7xl p-6">{children}</div>
};

export default Layout