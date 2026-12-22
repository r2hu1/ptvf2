"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { sideHustlesData, type SideHustleApp } from "@/lib/sidehustles-data";
import { SideHustleCard } from "@/components/sidehustle-card";
import { SideHustleDialog } from "@/components/sidehustle-dialog";

export function SideHustles() {
  const [activeStackIndex, setActiveStackIndex] = useState<number | null>(null);
  const [selectedApp, setSelectedApp] = useState<SideHustleApp | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 640) {
        setActiveStackIndex(null);
        return;
      }

      const fontSize =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      let activeIdx: number | null = null;

      for (let i = sideHustlesData.length - 1; i >= 0; i--) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const expectedStickyTop = (4.5 + i * 1.5) * fontSize;

        if (rect.top <= expectedStickyTop + 12 && rect.bottom > expectedStickyTop) {
          activeIdx = i;
          break;
        }
      }

      setActiveStackIndex(activeIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section id="sidehustles" className="p-6 sm:p-8 bg-background py-0!">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm text-foreground font-medium tracking-wider">
              Few Side-Hustles
            </h2>
            <p className="text-xs text-foreground/60 mt-1">
              Some of the commercial apps i{"'"}ve built on the side.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-4 sm:grid sm:grid-cols-2 sm:gap-0 sm:rounded-xl sm:border sm:border-border sm:overflow-hidden"
        >
          {sideHustlesData.map((app, index) => (
            <SideHustleCard
              key={app.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              app={app}
              index={index}
              isTopStacked={activeStackIndex === index}
              onSelect={setSelectedApp}
            />
          ))}
        </motion.div>
      </motion.div>

      <SideHustleDialog
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
      />
    </section>
  );
}
