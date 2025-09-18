import * as React from "react";
import { GalleryVerticalEnd } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroupLabel,
  SidebarRail,
} from "@/components/ui/sidebar";

// Simplified data with only main menu items
const data = {
  navMain: [
    { title: "Dashboard", url: "/teacher-dashboard" },
    { title: "Classrooms", url: "/teacher/classrooms" },
    { title: "Students", url: "/teacher/students" },
    { title: "Analytics", url: "/teacher/analytics" },
    { title: "Resources", url: "/teacher/resources" },
    { title: "Communication", url: "/teacher/communication" },
    { title: "Settings", url: "/teacher/settings" },
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar {...props}>
      {/* Header with logo/title */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Teacher Panel</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Main menu (flat, no collapsible) */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>{item.title}</a>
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
