import * as React from "react";
import { GalleryVerticalEnd } from "lucide-react";
import { ChevronRight } from "lucide-react"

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
} from "@/components/ui/sidebar"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/teacher/dashboard",
      items: [],
    },
    {
      title: "Classrooms",
      url: "/teacher/classrooms",
      items: [
        // {
        //   title: "Create Classroom",
        //   url: "/teacher/classrooms/create",
        // },
        // {
        //   title: "Manage Classrooms",
        //   url: "/teacher/classrooms/manage",
        // },
      ],
    },
    {
      title: "Students",
      url: "/teacher/students",
      items: [
        // {
        //   title: "Student List",
        //   url: "/teacher/students/list",
        // },
        // {
        //   title: "Performance Reports",
        //   url: "/teacher/students/reports",
        // },
      ],
    },
    {
      title: "Analytics",
      url: "/teacher/analytics",
      items: [
        // {
        //   title: "Risk Prediction",
        //   url: "/teacher/analytics/risk",
        // },
        // {
        //   title: "Progress Graphs",
        //   url: "/teacher/analytics/progress",
        // },
      ],
    },
    {
      title: "Resources",
      url: "/teacher/resources",
      items: [
        // {
        //   title: "AI Recommendations",
        //   url: "/teacher/resources/recommendations",
        // },
        // {
        //   title: "Practice Tests",
        //   url: "/teacher/resources/tests",
        // },
      ],
    },
    {
      title: "Communication",
      url: "/teacher/communication",
      items: [
        // {
        //   title: "Parents",
        //   url: "/teacher/communication/parents",
        // },
        // {
        //   title: "Students",
        //   url: "/teacher/communication/students",
        // },
      ],
    },
    {
      title: "Settings",
      url: "/teacher/settings",
      items: [
        // {
        //   title: "Profile",
        //   url: "/teacher/settings/profile",
        // },
        // {
        //   title: "Notifications",
        //   url: "/teacher/settings/notifications",
        // },
      ],
    },
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="text-2xl font-bold tracking-wide text-sidebar-foreground">
                    predictEd
                  </span> 
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="gap-0"> 
        {data.navMain.map((item) => (
          <Collapsible
            key={item.title}
            title={item.title}
            defaultOpen
            className="group/collapsible"
          >
            <SidebarGroup>
              <SidebarGroupLabel
                asChild
                className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
              >
                <div className="flex items-center w-full"> 
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="flex-1">
                      {item.title}
                    </a>
                  </SidebarMenuButton>
 
                  {item.items.length > 0 && (
                    <CollapsibleTrigger asChild>
                      <button className="ml-auto">
                        <ChevronRight className="transition-transform group-data-[state=open]/collapsible:rotate-90" />
                      </button>
                    </CollapsibleTrigger>
                  )}
                </div>
              </SidebarGroupLabel>
                 
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.items.map((child) => (
                      <SidebarMenuItem key={child.title}>
                        <SidebarMenuButton asChild>
                          <a href={child.url}>{child.title}</a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>

        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
