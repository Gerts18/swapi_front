import { createRootRoute, Link, Outlet, useLocation } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Home, Film, Sparkles, Warehouse } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from 'src/components/ui/sidebar';
import { Separator } from 'src/components/ui/separator';

const RootLayout = () => {
  const location = useLocation();

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarHeader className="border-b border-sidebar-border/50 pb-3">
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Sparkles className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-sidebar-foreground leading-none">
                Explorador SWAPI
              </span>
              <span className="text-xs text-muted-foreground">
                Universo Star Wars
              </span>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navegación</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link to="/" />}
                    isActive={location.pathname === '/'}
                    tooltip="Inicio"
                  >
                    <Home />
                    <span>Inicio</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link to="/films" />}
                    isActive={location.pathname.startsWith('/films')}
                    tooltip="Películas"
                  >
                    <Film />
                    <span>Películas</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link to="/garage" />}
                    isActive={location.pathname.startsWith('/garage')}
                    tooltip="Garaje"
                  >
                    <Warehouse />
                    <span>Garaje</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border/50 p-4">
          <div className="text-xs text-muted-foreground text-center">
            Desarrollado con SWAPI &amp; shadcn/ui
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 transition-[width,height] ease-linear">
          <SidebarTrigger />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="text-sm font-medium text-muted-foreground">
            {location.pathname === '/' && 'Vista general'}
            {location.pathname.startsWith('/films') && 'Películas de Star Wars'}
            {location.pathname.startsWith('/garage') && 'Garaje de Naves'}
            {!['/', '/films', '/garage'].some((p) => location.pathname.startsWith(p)) && 'SWAPI'}
          </div>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </SidebarInset>

      <TanStackRouterDevtools />
    </SidebarProvider>
  );
};

export const Route = createRootRoute({ component: RootLayout });


