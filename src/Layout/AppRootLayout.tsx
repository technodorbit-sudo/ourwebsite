import { Outlet } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteLoader } from "@/components/SiteLoader";
import { ThemeCustomizerWidget } from "@/components/ThemeCustomizerWidget";
import { SiteProtection } from "@/components/SiteProtection";
import { CustomCursor } from "@/components/CustomCursor";

export default function AppRootLayout() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <SiteLoader />
        <Outlet />
        <ThemeCustomizerWidget />
        <SiteProtection />
        <CustomCursor />
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
