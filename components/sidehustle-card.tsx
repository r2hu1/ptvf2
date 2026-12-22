"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { SideHustleApp } from "@/lib/sidehustles-data";

interface SideHustleCardProps {
  app: SideHustleApp;
  index: number;
  isTopStacked: boolean;
  onSelect: (app: SideHustleApp) => void;
}

export const SideHustleCard = forwardRef<HTMLButtonElement, SideHustleCardProps>(
  function SideHustleCard({ app, index, isTopStacked, onSelect }, ref) {
    return (
      <motion.button
        type="button"
        ref={ref}
        onClick={() => onSelect(app)}
        style={{
          top: `calc(4.5rem + ${index * 1.5}rem)`,
        }}
        className="group relative block w-full text-left cursor-pointer overflow-hidden bg-background transition-colors duration-200 hover:bg-secondary/50
          sticky sm:static
          rounded-xl sm:rounded-none
          border border-border sm:border-0
          sm:border-b sm:border-border
          sm:[&:nth-child(odd)]:border-r
          sm:[&:nth-last-child(-n+2)]:border-b-0
          sm:[&:last-child]:border-b-0"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-secondary/20 border-b border-border/40">
          <Image
            src={app.image}
            alt={app.name}
            fill
            className={cn(
              "object-cover transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0",
              isTopStacked ? "grayscale-0!" : "grayscale"
            )}
          />
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-medium text-foreground">{app.name}</h3>
            <ArrowUpRight className="size-3.5 text-foreground/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </div>

          <p className="mt-1.5 line-clamp-2 text-xs font-normal leading-relaxed text-foreground/60">
            {app.description}
          </p>
        </div>
      </motion.button>
    );
  }
);
