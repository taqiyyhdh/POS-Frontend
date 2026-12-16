import { createContext, useContext } from "react";

// Context = "papan pengumuman" bersama. Sidebar dan Navbar adalah komponen
// terpisah, tetapi keduanya perlu tahu apakah laci menu (di ponsel) sedang
// terbuka. Navbar membukanya lewat tombol Menu, Sidebar menutupnya.
// File ini sengaja hanya berisi context + hook (tanpa komponen) supaya aturan
// lint react-refresh/only-export-components tidak protes.
export const SidebarContext = createContext({
  mobileOpen: false,
  openSidebar: () => {},
  closeSidebar: () => {},
});

export function useSidebar() {
  return useContext(SidebarContext);
}
