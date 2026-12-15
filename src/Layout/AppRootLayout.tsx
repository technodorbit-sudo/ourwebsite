import { Outlet } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteLoader } from "@/components/SiteLoader";
import { ThemeCustomizerWidget } from "@/components/ThemeCustomizerWidget";
import { SiteProtection } from "@/components/SiteProtection";
import { CustomCursor } from "@/components/CustomCursor";
import { JsonLd } from "@/components/JsonLd";
import { buildGlobalGraphJsonLd } from "@/lib/seo";

export default function AppRootLayout() {
  return (
    <ThemeProvider>
      <JsonLd data={buildGlobalGraphJsonLd()} />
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
