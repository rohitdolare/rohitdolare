"use client";

import { SoundToggle } from "@/components/audio/SoundToggle";
import { ContactFab } from "@/components/ContactFab";
import { GlassNav } from "@/components/glass/GlassNav";
import { SiteFooter } from "@/components/glass/SiteFooter";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { WelcomeIntro } from "@/components/motion/WelcomeIntro";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <CustomCursor />
        <WelcomeIntro />
        <ScrollProgress />
        <div className="atmosphere" aria-hidden />
        <GlassNav />
        <PageTransition>
          <div className="flex min-h-full flex-col">
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
        </PageTransition>
        <SoundToggle />
        <ContactFab />
      </SmoothScroll>
    </ThemeProvider>
  );
}
