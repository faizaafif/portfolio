"use client";

import { DESKTOP_ICONS } from "@/lib/apps";
import { useFavourites, useIconMenu } from "@/lib/iconStore";
import { useDesktop } from "@/lib/windowStore";
import { StarIcon } from "@/components/icons/UiIcons";
import { ContextMenu, MenuSeparator, menuItemClass } from "./ContextMenu";

/** Right-click menu for a desktop icon: Open, Properties, Add to / Remove from favourites. */
export function IconContextMenu() {
  const menu = useIconMenu((s) => s.menu);
  const closeMenu = useIconMenu((s) => s.closeMenu);
  const showProperties = useIconMenu((s) => s.showProperties);
  const favourites = useFavourites((s) => s.favourites);
  const toggleFavourite = useFavourites((s) => s.toggleFavourite);
  const open = useDesktop((s) => s.open);

  if (!menu) return null;
  const icon = DESKTOP_ICONS.find((i) => i.opens === menu.id);
  if (!icon) return null;
  const isFavourite = favourites.includes(menu.id);

  return (
    <ContextMenu x={menu.x} y={menu.y} label={`${icon.label} options`} onClose={closeMenu}>
      <li role="none">
        <button
          type="button"
          role="menuitem"
          className={`${menuItemClass} font-bold`}
          onClick={() => {
            closeMenu();
            open(menu.id);
          }}
        >
          <span className="w-4" aria-hidden="true" />
          Open
        </button>
      </li>
      <li role="none">
        <button
          type="button"
          role="menuitem"
          className={menuItemClass}
          onClick={() => showProperties(menu.id)}
        >
          <span className="w-4" aria-hidden="true" />
          Properties
        </button>
      </li>
      <MenuSeparator />
      <li role="none">
        <button
          type="button"
          role="menuitem"
          className={menuItemClass}
          onClick={() => {
            toggleFavourite(menu.id);
            closeMenu(true);
          }}
        >
          <StarIcon size={16} filled={isFavourite} className="text-purple" />
          {isFavourite ? "Remove from favourites" : "Add to favourites"}
        </button>
      </li>
    </ContextMenu>
  );
}
