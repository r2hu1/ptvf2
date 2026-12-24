"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/constants";
import type { SideHustleApp } from "@/lib/sidehustles-data";
import {
	GlassDialog,
	GlassDialogClose,
	GlassDialogContent,
	GlassDialogDescription,
	GlassDialogFooter,
	GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import { LucideMail } from "lucide-react";

interface SideHustleDialogProps {
	app: SideHustleApp | null;
	onClose: () => void;
}

export function SideHustleDialog({ app, onClose }: SideHustleDialogProps) {
	return (
		<GlassDialog
			open={app !== null}
			onOpenChange={(open) => {
				if (!open) onClose();
			}}
		>
			<GlassDialogContent
				blur={10}
				tint={0.9}
				className="w-[min(48rem,calc(100%-2rem))] max-h-[90vh]"
			>
				{app && (
					<>
						<GlassDialogTitle>{app.name}</GlassDialogTitle>
						<GlassDialogDescription className="text-sm!">
							{app.description}
						</GlassDialogDescription>

						<div className="min-h-0 flex-1 overflow-y-auto no-scrollbar space-y-6 pr-1">
							<div className="w-full overflow-hidden rounded-2xl border border-current/10 bg-current/5">
								<Image
									src={app.image}
									alt={app.name}
									width={1600}
									height={900}
									className="w-full h-auto object-contain"
								/>
							</div>

							<div className="space-y-2">
								<h4 className="text-xs font-medium uppercase tracking-wider opacity-60">
									Description
								</h4>
								<p className="text-sm leading-relaxed opacity-85">
									{app.description}
								</p>
							</div>

							<div className="space-y-3">
								<h4 className="text-xs font-medium uppercase tracking-wider opacity-60">
									What it does
								</h4>
								<div className="space-y-3">
									{app.whatItDoes.map((paragraph, i) => (
										<p
											key={`${app.id}-what-${i}`}
											className="text-sm leading-relaxed opacity-80"
										>
											{paragraph}
										</p>
									))}
								</div>
							</div>

							<div className="space-y-3">
								<h4 className="text-xs font-medium uppercase tracking-wider opacity-60">
									Why I built it
								</h4>
								<div className="space-y-3">
									{app.whyIBuiltIt.map((paragraph, i) => (
										<p
											key={`${app.id}-why-${i}`}
											className="text-sm leading-relaxed opacity-80"
										>
											{paragraph}
										</p>
									))}
								</div>
							</div>
						</div>

						<GlassDialogFooter>
							<GlassDialogClose>Close</GlassDialogClose>
							<GlassDialogClose
								className="bg-primary text-primary-foreground hover:bg-primary/80"
								onClick={() => {
									window.location.href = `mailto:${siteConfig.contact.email}`;
								}}
							>
								Build Something Together <LucideMail className="size-3.5" />
							</GlassDialogClose>
						</GlassDialogFooter>
					</>
				)}
			</GlassDialogContent>
		</GlassDialog>
	);
}
