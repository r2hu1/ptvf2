"use client";

import { siteConfig } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import Link from "next/link";
import { GlassButton } from "./liquid-glass";
import { useEffect, useRef, useState } from "react";
import { HeatmapCalendar } from "./heatmap-calendar";
import { HoverText, Underline } from "./underline";
import { toast } from "sonner";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";

export function Hero() {
	const [copied, setCopied] = useState(false);

	const handleCopyEmail = () => {
		navigator.clipboard.writeText(siteConfig.contact.email);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
		toast.success("Email copied to clipboard!");
	};

	const [data, setData] = useState<{ date: string; value: number }[]>([]);
	useEffect(() => {
		const fetchData = async () => {
			const res = await fetch("/api/github/cont");
			const json = await res.json();
			setData(json);
		};
		fetchData();
	}, []);

	const scrollRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (data.length > 0) {
			requestAnimationFrame(() => {
				const viewport = scrollRef.current?.querySelector(
					"[data-radix-scroll-area-viewport]",
				) as HTMLElement | null;

				if (viewport) {
					viewport.scrollLeft = viewport.scrollWidth;
				}
			});
		}
	}, [data]);

	return (
		<motion.section
			id="about"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
			className="p-6 sm:p-8 -mt-8 py-0! pb-0"
		>
			<div className="space-y-3">
				<p className="text-[14.5px] text-foreground/70 leading-relaxed font-normal">
					I&apos;m a software engineer who enjoys building things. I&apos;ve
					worked with Pre-Seed, Seed, and Series A. and mncs built products for{" "}
					clients., and spent years creating my own projects. Most of my time is
					spent building products, contributing to open source, and
					experimenting with new ideas. I&apos;ve built bunch of projects,{" "}
					ranging from AI tools and SaaS products to developer tools and
					automation software, and my open-source work has earned hundreds of
					GitHub stars.
				</p>

				<p className="text-[14.5px] text-foreground/70 leading-relaxed font-normal">
					When I&apos;m not working, I&apos;m usually shipping another side
					project or contributing to projects I use myself.
				</p>

				<div className="flex flex-wrap items-center gap-3 py-2!">
					<GlassButton
						size="sm"
						material="tinted"
						className="bg-foreground text-background"
						asChild
					>
						<Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
							View Resume <ArrowUpRight className="size-3.5" />
						</Link>
					</GlassButton>

					<GlassButton
						size="sm"
						className="cursor-pointer flex items-center gap-2"
						onClick={handleCopyEmail}
					>
						{copied ? "Copied" : "Copy Email"}
						{copied ? (
							<Check className="size-3.5" />
						) : (
							<Copy className="size-3.5" />
						)}
					</GlassButton>
				</div>

				<ScrollArea ref={scrollRef} className="py-4 -mb-6 mt-5!">
					<Link
						href="https://github.com/r2hu1"
						target="_blank"
						rel="noopener noreferrer"
					>
						{data.length > 0 && (
							<HeatmapCalendar className="-ml-10!" legend={false} data={data} />
						)}
					</Link>

					<ScrollBar orientation="vertical" />
				</ScrollArea>
			</div>
		</motion.section>
	);
}
