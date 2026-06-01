import { LayoutDashboard, Megaphone, Bell, Settings, LogOut, Moon, Sun, AlertCircle, GitBranch, CalendarDays, Users as UsersIcon, Link2 } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import { usePermissions } from "@/hooks/usePermissions";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { DEFAULT_PLATFORM_LOGO, readPlatformBranding } from "@/lib/platformBranding";
import { useEffect, useState } from "react";

export function AppSidebar() {
  const { signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { state, toggleSidebar } = useSidebar();
  const isMobile = useIsMobile();
  const collapsed = state === "collapsed";
  const perms = usePermissions();
  const [branding, setBranding] = useState(() => readPlatformBranding());
  const logoSrc = branding.logoDataUrl || DEFAULT_PLATFORM_LOGO;

  useEffect(() => {
    const syncBranding = () => setBranding(readPlatformBranding());
    window.addEventListener("platform-branding-change", syncBranding);
    window.addEventListener("storage", syncBranding);
    return () => {
      window.removeEventListener("platform-branding-change", syncBranding);
      window.removeEventListener("storage", syncBranding);
    };
  }, []);

  const navItems = [
    { title: "Dashboard", url: "/", icon: LayoutDashboard, show: perms.canDashboard },
    { title: "Campanhas", url: "/campaigns", icon: Megaphone, show: perms.canCampaigns },
    { title: "Análise de Funis", url: "/funnels", icon: GitBranch, show: perms.canFunnels },
    { title: "Datas & Turmas", url: "/classes", icon: CalendarDays, show: perms.canClasses },
    { title: "Leads incompletos", url: "/leads-incompletos", icon: AlertCircle, show: perms.isMaster },
    { title: "Alertas", url: "/alerts", icon: Bell, show: perms.isMaster },
    { title: "Usuários", url: "/users", icon: UsersIcon, show: perms.isMaster },
    { title: "Integrações", url: "/integrations", icon: Link2, show: perms.isMaster },
    { title: "Configurações", url: "/settings", icon: Settings, show: perms.isMaster },
  ].filter((i) => i.show);

  const handleNavClick = () => {
    if (isMobile) toggleSidebar();
  };

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="p-4">
        <div className="flex items-center min-h-16">
          <img
            src={logoSrc}
            alt="Logo da plataforma"
            className={branding.logoDataUrl ? "platform-brand-logo max-h-20" : "platform-brand-logo platform-brand-logo-default max-h-20"}
            style={collapsed ? { width: 38 } : undefined}
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground/70 transition-all duration-300 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                      onClick={handleNavClick}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 space-y-1">
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "sm"}
          className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all duration-300"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <div className="relative h-4 w-4 shrink-0">
            <Sun className={`h-4 w-4 absolute inset-0 transition-all duration-500 ${theme === "dark" ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`} />
            <Moon className={`h-4 w-4 absolute inset-0 transition-all duration-500 ${theme === "dark" ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`} />
          </div>
          {!collapsed && <span className="ml-3">{theme === "dark" ? "Modo Claro" : "Modo Escuro"}</span>}
        </Button>
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "sm"}
          className="w-full justify-start text-sidebar-foreground/70 hover:text-destructive hover:bg-sidebar-accent transition-all duration-300"
          onClick={signOut}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="ml-3">Sair</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
