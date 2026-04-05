import { Separator } from "@/components/ui/separator";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  ref?: React.Ref<HTMLElement>;
};

export function Header({ className, children, ...props }: HeaderProps) {
  const { open } = useSidebar();
  return (
    <header
      className={cn(
        "app-drag-region sticky top-0 z-50 h-12 bg-sidebar",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "relative flex h-full items-center gap-3 p-4 sm:gap-4",
          "after:absolute after:inset-0 after:-z-10 after:bg-background/20 after:backdrop-blur-lg"
        )}
      >
        {!open && <div className="hidden h-full w-13 rtl:block" />}
        <SidebarTrigger
          className="max-md:scale-125"
          size="icon-sm"
          variant="secondary"
        />
        <Separator className="-mt-1.5 h-4" orientation="vertical" />
        {children}
        <div className="h-full w-28 rtl:hidden" />
      </div>
    </header>
  );
}
