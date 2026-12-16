import { useCallback, useMemo, useState } from "react";
import { SidebarContext } from "./sidebarContext";

// Menyimpan status laci menu ponsel dan membagikannya ke semua komponen
// di bawahnya (lihat src/main.jsx).
export default function SidebarProvider({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const openSidebar = useCallback(() => setMobileOpen(true), []);
  const closeSidebar = useCallback(() => setMobileOpen(false), []);

  const value = useMemo(
    () => ({ mobileOpen, openSidebar, closeSidebar }),
    [mobileOpen, openSidebar, closeSidebar],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}
