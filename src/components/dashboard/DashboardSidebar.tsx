import { LayoutDashboard, Package as Logo, User, Settings, LogOut, Coins } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Settings", url: "/settings", icon: Settings },
];

const DashboardSidebar = () => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  const handleLogout = () => {
    // Simple simulation of logout
    window.location.href = "/";
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200 bg-white">
      <SidebarHeader className="h-16 flex flex-row items-center gap-3 px-6 border-b border-slate-100">
        <div className="h-8 w-8 rounded bg-slate-900 flex items-center justify-center flex-shrink-0 shadow-sm">
          <Logo className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <div className="flex flex-col text-left">
            <span className="font-bold text-slate-900 text-sm tracking-tight transition-all">AutoExtract AI</span>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className="px-3 pt-6">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-10 rounded-lg">
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard"}
                      className="text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      activeClassName="bg-slate-100 text-slate-900 font-semibold"
                    >
                      <item.icon className="mr-3 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-slate-100">
        <SidebarMenu className="gap-2">
          {!collapsed && (
            <div className="px-3 py-2 flex items-center gap-3 text-slate-500 mb-1">
              <Coins className="h-4 w-4" />
              <span className="text-xs font-semibold">Credits: 2,450</span>
            </div>
          )}

          <SidebarMenuItem>
            <SidebarMenuButton asChild className="h-12 rounded-xl group p-0">
              <NavLink
                to="/profile"
                className="flex items-center w-full px-2 gap-3 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all"
                activeClassName="bg-slate-100 text-slate-900 font-semibold"
              >
                <Avatar className="h-8 w-8 border border-slate-200 transition-transform group-hover:scale-105">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback className="bg-slate-100 text-slate-600 text-[10px] font-bold">JD</AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex flex-col items-start min-w-0">
                    <span className="text-xs font-bold text-slate-900 truncate">John Doe</span>
                    <span className="text-[10px] text-slate-500 font-medium truncate">View Profile</span>
                  </div>
                )}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              className="h-10 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut className="mr-3 h-4 w-4" />
              {!collapsed && <span>Logout</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
