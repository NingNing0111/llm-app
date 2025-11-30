"use client";

import * as React from "react";
import { Command, Frame, LifeBuoy, Map, PieChart, Send } from "lucide-react";

import { NavMain } from "./NavMain";
import { NavUser } from "./NavUser";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const data = {
  user: {
    name: "宁.",
    email: "zdncode@gmail.com",
    avatar:
      "https://pgthinker.me/wp-content/uploads/2024/10/WeChatd0bbda5c8493abf38997bc0c6618ddda.jpg",
  },
  navMain: [
    {
      id: "1",
      title: "打招呼",
      createTime: "2025-11-14 12:33:22",
    },
    {
      id: "2",
      title: "打招呼2",
      createTime: "2025-11-14 12:31:22",
    },
    {
      id: "3",
      title: "打招呼3",
      createTime: "2025-11-10 12:33:22",
    },
    {
      id: "4",
      title: "打招呼4",
      createTime: "2025-11-01 12:33:22",
    },
    {
      id: "5",
      title: "打招呼5",
      createTime: "2025-11-07 12:33:22",
    },
    {
      id: "6",
      title: "打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6",
      createTime: "2025-11-07 12:33:22",
    },
    {
      id: "7",
      title: "打招呼7",
      createTime: "2025-11-01 12:33:22",
    },
    {
      id: "8",
      title: "打招呼8",
      createTime: "2025-11-21 12:33:22",
    },
    {
      id: "9",
      title: "打招呼9",
      createTime: "2025-11-23 12:33:22",
    },
    {
      id: "10",
      title: "打招呼10",
      createTime: "2025-09-23 12:33:22",
    },
        {
      id: "11",
      title: "打招呼9",
      createTime: "2025-11-23 12:33:22",
    },
    {
      id: "12",
      title: "打招呼10",
      createTime: "2025-09-23 12:33:22",
    },
        {
      id: "13",
      title: "打招呼9",
      createTime: "2025-11-23 12:33:22",
    },
    {
      id: "14",
      title: "打招呼10",
      createTime: "2025-09-23 12:33:22",
    },
  ],
  navSecondary: [
    {
      title: "帮助中心",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "用户反馈",
      url: "#",
      icon: Send,
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]! "
      {...props}
    >
      <SidebarHeader className="pt-8 h-18">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Chat X</span>
                  <span className="truncate text-xs">免费版</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter className="pb-6">
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
