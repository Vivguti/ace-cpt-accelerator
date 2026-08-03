"use client";

import * as React from "react";
import {
  BookOpen,
  CalendarDays,
  LayoutDashboard,
  BrainCircuit,
  GraduationCap,
  Activity,
  Layers,
  Settings,
  PieChart,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

const navItems = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "30-Day Plan",
    url: "/dashboard/study-plan",
    icon: CalendarDays,
  },
  {
    title: "Flashcards",
    url: "/dashboard/flashcards",
    icon: Layers,
  },
  {
    title: "Question Bank",
    url: "/dashboard/question-bank",
    icon: BookOpen,
  },
  {
    title: "Practice Exams",
    url: "/dashboard/practice-exams",
    icon: GraduationCap,
  },
  {
    title: "Anatomy Lab",
    url: "/dashboard/anatomy-lab",
    icon: Activity,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar {...props}>
      <SidebarHeader className="flex items-center pt-6 pb-4 px-4">
        <div className="flex flex-row items-center gap-3 font-semibold text-xl w-full text-left">
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="leading-tight">ACE-CPT<br/><span className="text-sm font-normal text-muted-foreground">Accelerator</span></span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Study Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton render={<Link href={item.url} />} isActive={pathname === item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
