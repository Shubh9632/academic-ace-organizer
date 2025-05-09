
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter,
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { CalendarIcon, ClockIcon, ListTodoIcon, CheckIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const MENU_ITEMS = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: CheckIcon,
  },
  {
    title: "Tasks & Deadlines",
    url: "/tasks",
    icon: ListTodoIcon,
  },
  {
    title: "Timetable",
    url: "/timetable",
    icon: ClockIcon,
  },
  {
    title: "Calendar",
    url: "/calendar",
    icon: CalendarIcon,
  }
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="py-4">
        <div className="flex flex-col items-center justify-center px-4 gap-2">
          <h2 className="text-2xl font-semibold text-primary">AcademicAce</h2>
          <p className="text-sm text-muted-foreground">Task & Deadline Manager</p>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {MENU_ITEMS.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild active={isActive}>
                      <Link to={item.url} className="flex items-center gap-3">
                        <item.icon size={20} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AcademicAce
          </span>
          <SidebarTrigger />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
