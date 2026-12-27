import { Menu as MenuPrimitive } from "@base-ui/react/menu";

function DropdownMenu(props) {
  return <MenuPrimitive.Root {...props} />;
}

function DropdownMenuTrigger({ className = "", ...props }) {
  return (
    <MenuPrimitive.Trigger
      className={className}
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  );
}

function DropdownMenuContent({
  align = "end",
  className = "",
  sideOffset = 4,
  ...props
}) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner align={align} sideOffset={sideOffset}>
        <MenuPrimitive.Popup
          className={`z-50 flex min-w-32 flex-col gap-1 rounded-lg border border-hero-border bg-hero-panel p-2 shadow-xl outline-none ${className}`}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuLinkItem({ className = "", ...props }) {
  return (
    <MenuPrimitive.LinkItem
      className={`rounded-md px-3 py-2 text-sm outline-none data-[highlighted]:bg-hero-blue/15 ${className}`}
      closeOnClick
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
};
