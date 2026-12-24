"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useTheme } from "next-themes";
import {
	FaGithub,
	FaLinkedin,
	FaTwitter,
	FaDiscord,
	FaInstagram,
	FaEnvelope,
} from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { siteConfig } from "@/lib/constants";
import { usePreloader } from "./preloader-context";
import { GlassButton } from "./liquid-glass";
import {
	GlassDropdownMenu,
	GlassDropdownMenuContent,
	GlassDropdownMenuItem,
	GlassDropdownMenuTrigger,
} from "./liquid-glass/glass-dropdown-menu";

const socials: { icon: IconType; url: string; label: string }[] = [
	{ icon: FaGithub, url: siteConfig.links.github, label: "GitHub" },
	{ icon: FaLinkedin, url: siteConfig.links.linkedin, label: "LinkedIn" },
	{ icon: FaTwitter, url: siteConfig.links.twitter, label: "Twitter" },
	{ icon: FaDiscord, url: siteConfig.links.discord, label: "Discord" },
	{ icon: FaInstagram, url: siteConfig.links.instagram, label: "Instagram" },
	{
		icon: FaEnvelope,
		url: `mailto:${siteConfig.contact.email}`,
		label: "Email",
	},
];

export function Header() {
	const { done } = usePreloader();
	const { resolvedTheme } = useTheme();
	const [isHovered, setIsHovered] = useState(false);

	const targetTheme = resolvedTheme === "dark" ? "light" : "dark";

	return (
		<motion.header
			id="header"
			initial={{ opacity: 0 }}
			animate={done ? { opacity: 1 } : { opacity: 0 }}
			transition={{ duration: 0.4, ease: "easeOut" }}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
			className="p-6 sm:p-8 py-0! cursor-pointer"
		>
			<div className="flex gap-4 flex-wrap items-center justify-between">
				<div className="flex items-center gap-3.5">
					<div className="relative">
						<div className="size-12" />

						{done && (
							<motion.img
								layoutId="avatar"
								src={siteConfig.avatarUrl}
								alt={siteConfig.name}
								className="absolute inset-0 size-12 rounded-full!"
								transition={{ type: "spring", stiffness: 180, damping: 22 }}
							/>
						)}

						<span className="absolute bottom-0.5 right-0.5 hidden h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-background">
							<span className="absolute inset-0 block h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
						</span>
					</div>

					<div className="grid gap-px">
						<h1 className="text-[15px] font-semibold tracking-tight text-foreground">
							{siteConfig.name}
						</h1>
						<p className="text-[12.5px] text-foreground/70 font-medium h-5 flex items-center">
							<AnimatePresence mode="wait">
								{/*{isHovered ? (
									<motion.span
										key="theme-hint"
										initial={{ opacity: 0, y: 2 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -2 }}
										transition={{ duration: 0.15 }}
										className="text-foreground/80 font-normal"
									>
										press <span className="bg-muted p-px px-1 rounded">d</span>{" "}
										for {targetTheme} mode
									</motion.span>
								) : (*/}
								<motion.span
									key="job-title"
									initial={{ opacity: 0, y: 2 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -2 }}
									transition={{ duration: 0.15 }}
								>
									{siteConfig.jobTitle}
								</motion.span>
							</AnimatePresence>
						</p>
					</div>
				</div>

				<div className="flex items-center">
					{socials.slice(0, 3).map((social) => (
						<GlassButton
							key={social.label}
							asChild
							size="sm"
							className="flex size-8! -ml-2 items-center justify-center rounded-full p-0! first:ml-0 [&_svg]:size-4"
						>
							<Link
								href={social.url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={social.label}
							>
								<social.icon />
							</Link>
						</GlassButton>
					))}

					<GlassDropdownMenu over="edge">
						<GlassDropdownMenuTrigger
							aria-label="Open social links"
							className="flex size-8! ml-1.5 items-center justify-center rounded-full p-0! first:ml-0 [&_svg]:size-4"
						>
							<Plus />
						</GlassDropdownMenuTrigger>
						<GlassDropdownMenuContent align="end">
							{socials.map((e) => (
								<GlassDropdownMenuItem
									key={e.label}
									onSelect={() =>
										window.open(e.url, "_blank", "noopener,noreferrer")
									}
								>
									<e.icon />
									{e.label}
								</GlassDropdownMenuItem>
							))}
						</GlassDropdownMenuContent>
					</GlassDropdownMenu>
				</div>
			</div>
		</motion.header>
	);
}
