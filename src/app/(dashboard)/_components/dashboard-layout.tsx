"use client";

import z from "zod";
import Link from "next/link";
import { motion } from "motion/react";
import { ReactNode, useState } from "react";
import * as Collapsible from "@radix-ui/react-collapsible";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Apple,
  Boxes,
  ChevronDown,
  ChevronLeft,
  LogOut,
  Menu,
  Utensils,
} from "lucide-react";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { customErrorMap } from "@/lib/custom-error-map";
import { Session } from "next-auth";
import { useSignOut } from "@/app/(auth)/sign-in/_services/use-signin-mutations";
import { Role } from "$/generated/prisma";

z.setErrorMap(customErrorMap);

type DashboardLayoutProps = {
  children: ReactNode;
  session: Session;
};

type RouteGroupType = {
  group: string;
  items: {
    href: string;
    label: string;
    icon: ReactNode;
  }[];
}[];

const ROUTE_GROUPS: RouteGroupType = [
  {
    group: "Foods Management",
    items: [
      {
        href: "/admin/foods-management/foods",
        label: "Foods",
        icon: <Apple className="mr-2 size-3" />,
      },
      {
        href: "/admin/foods-management/categories",
        label: "Categories",
        icon: <Boxes className="mr-2 size-3" />,
      },
      {
        href: "/admin/foods-management/serving-units",
        label: "Serving Units",
        icon: <Apple className="mr-2 size-3" />,
      },
    ],
  },
  {
    group: "Meals Management",
    items: [
      {
        href: "/client",
        label: "Meals",
        icon: <Utensils className="mr-2 size-3" />,
      },
    ],
  },
];

type RouteGroupProps = RouteGroupType[number];

const RouteGroup = ({ group, items }: RouteGroupProps) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger asChild>
        <Button
          className="text-foreground/80 w-full font-normal flex justify-between"
          variant="ghost"
        >
          {group}
          <div className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <ChevronDown />
          </div>
        </Button>
      </Collapsible.Trigger>
      <Collapsible.Content forceMount>
        <motion.div
          className={`flex flex-col gap-2 ${
            !open ? "pointer-events-none" : ""
          }`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {items.map((item) => {
            return (
              <Button
                className="w-full justify-start font-normal"
                variant="link"
                asChild
                key={item.href}
              >
                <Link
                  href={item.href}
                  className={`flex items-center rounded-md px-5 py-1 transition-all ${
                    pathname === item.href
                      ? "bg-foreground/10 hover:bg-foreground/5"
                      : "hover:bg-foreground/10"
                  }`}
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </Link>
              </Button>
            );
          })}
        </motion.div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
};

const DashboardLayout = ({ children, session }: DashboardLayoutProps) => {
  if (!session || !session.user) return;

  const [open, setOpen] = useState(false);
  const signOutMutation = useSignOut();
  const userRole = session.user.role;

  const filteredRouteGroups = ROUTE_GROUPS.filter((group) => {
    if (userRole === Role.ADMIN) {
      return group.group === "Foods Management";
    } else {
      return group.group === "Meals Management";
    }
  });

  const handleLogout = () => signOutMutation.mutate();

  return (
    <div className="bg-background fixed z-10 h-13 w-full items-center justify-between border-b px-2">
      <Collapsible.Root
        className="h-full w-full"
        open={open}
        onOpenChange={setOpen}
      >
        <div className="flex w-full items-center justify-center">
          <Collapsible.Trigger className="m-2" asChild>
            <Button size="icon" variant="outline">
              <Menu />
            </Button>
          </Collapsible.Trigger>

          <div className="flex gap-1 w-full justify-end">
            <ThemeToggle />
            {session && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex h-9 items-center gap-2 px-2 "
                  >
                    <Avatar className="size-8">
                      <AvatarFallback>{session.user.name?.[0]}</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:inline">
                      {session.user.name}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="flex items-center gap-3 px-2 py-1.5">
                    <Avatar className="size-10">
                      <AvatarFallback>{session.user.name?.[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{session.user.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    variant="destructive"
                  >
                    <LogOut className="size-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {open && (
          <Collapsible.Content
            forceMount
            className={`bg-background fixed rounded-xl top-0 left-0 h-[50%] w-64 border  p-4 transition-transform duration-300 ${
              open ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between">
              <h1 className="font-semibold">
                {session.user.role === "user" ? "Client" : "Admin"} Dashboard{" "}
              </h1>
              <Collapsible.Trigger asChild>
                <Button size="icon" variant="outline">
                  <ChevronLeft />
                </Button>
              </Collapsible.Trigger>
            </div>
            <Separator className="my-2" />
            <div className="mt-4">
              {filteredRouteGroups.map((routeGroup) => (
                <RouteGroup {...routeGroup} key={routeGroup.group} />
              ))}
            </div>
          </Collapsible.Content>
        )}
      </Collapsible.Root>

      <main
        className={`transition-margin pb-32 h-screen overflow-y-scroll mt-5 flex-1 p-4 duration-300 ${
          open ? "ml-64" : ""
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export { DashboardLayout };
