"use client";

import { FaDiscord } from "react-icons/fa";
import { PullCord } from "./pull-cord";
import ThemeToggler from "./theme-changer";
import { GlassButton } from "./liquid-glass";
import { Copy } from "lucide-react";
import { toast } from "@/components/liquid-glass/glass-toast";

const DISCORD_LINK = "https://discord.gg/4FhjbBZV3m";

export function Footer() {
	const copyLink = async () => {
		await navigator.clipboard.writeText(DISCORD_LINK);
		toast.success("Copied Discord invite link to clipboard!");
	};

	return (
		<div id="footer" className="p-6 sm:p-8 py-0!">
			<footer className="flex items-center justify-between gap-4 rounded-xl border p-4">
				<div className="min-w-0">
					<h1 className="text-sm font-medium">Social Hub</h1>
					<p className="mt-0.5 text-xs text-muted-foreground">
						A chill space for builders, founders & vibe coders.
					</p>
				</div>

				<div className="flex shrink-0 items-center gap-2">
					<GlassButton
						size="sm"
						onClick={copyLink}
						aria-label="Copy Discord invite"
						className="w-8 !px-0"
					>
						<Copy className="size-3!" />
					</GlassButton>

					<GlassButton
						asChild
						size="sm"
						material="tinted"
						className="gap-2 bg-foreground text-background"
					>
						<a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer">
							Join <FaDiscord />
						</a>
					</GlassButton>
				</div>
			</footer>

			{/*// <ThemeToggler
			// 	variant="default"
			// 	size="default"
			// 	direction="rtl"
			// 	system={false}
			// />*/}

			{/*<PullCord />*/}
		</div>
	);
}
