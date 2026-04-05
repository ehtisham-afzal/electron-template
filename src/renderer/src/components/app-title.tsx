import { Link } from "@tanstack/react-router";
import { Signature } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SidebarMenuButton } from "@/components/ui/sidebar";

export function AppTitle() {
  return (
    <Link to="/">
      <SidebarMenuButton
        className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground rtl:flex-row-reverse"
        size="lg"
      >
        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <Signature className="size-4" />
        </div>
        <div className="relative grid flex-1 text-start text-sm leading-tight rtl:text-end">
          <span className="overflow-visible truncate font-semibold text-lg">
            Ledgerly
          </span>
          <Badge
            className="absolute -top-1 left-18 rounded-none rtl:right-18 rtl:left-auto"
            variant="outline"
          >
            Beta
          </Badge>
        </div>
      </SidebarMenuButton>
    </Link>
  );
}
