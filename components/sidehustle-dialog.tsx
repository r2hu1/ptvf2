"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/constants";
import type { SideHustleApp } from "@/lib/sidehustles-data";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { GlassButton } from "@/components/liquid-glass";
import { LucideMail } from "lucide-react";

interface SideHustleDialogProps {
	app: SideHustleApp | null;
	onClose: () => void;
}

export function SideHustleDialog({ app, onClose }: SideHustleDialogProps) {
	return (
		<Dialog
			open={app !== null}
			onOpenChange={(open) => {
				if (!open) onClose();
			}}
		>
			<DialogContent className="max-w-none sm:rounded-2xl! sm:max-w-3xl h-screen sm:h-[98%] rounded-none p-0 flex flex-col text-foreground border-0 ring-0 gap-0">
				{app && (
					<>
						<DialogHeader className="px-6 py-5 shrink-0">
							<DialogTitle className="text-base font-medium tracking-tight">
								{app.name}
							</DialogTitle>
							<DialogDescription className="-mt-1.5 text-xs text-foreground/60">
								{app.description}
							</DialogDescription>
						</DialogHeader>

						<div className="flex-1 overflow-y-auto no-scrollbar px-6 py-6">
							<div className="space-y-8">
								<div className="w-full overflow-hidden rounded-xl border border-border bg-secondary/20">
									<Image
										src={app.image}
										alt={app.name}
										width={1600}
										height={900}
										className="w-full h-auto object-contain"
									/>
								</div>

								<div className="space-y-2">
									<h4 className="text-xs font-medium uppercase tracking-wider text-foreground/50">
										Description
									</h4>
									<p className="text-sm leading-relaxed text-foreground/80">
										{app.description}
									</p>
								</div>

								<div className="space-y-3">
									<h4 className="text-xs font-medium uppercase tracking-wider text-foreground/50">
										What it does
									</h4>
									<div className="space-y-3">
										{app.whatItDoes.map((paragraph, i) => (
											<p
												key={`${app.id}-what-${i}`}
												className="text-sm leading-relaxed text-foreground/75"
											>
												{paragraph}
											</p>
										))}
									</div>
								</div>

								<div className="space-y-3">
									<h4 className="text-xs font-medium uppercase tracking-wider text-foreground/50">
										Why I built it
									</h4>
									<div className="space-y-3">
										{app.whyIBuiltIt.map((paragraph, i) => (
											<p
												key={`${app.id}-why-${i}`}
												className="text-sm leading-relaxed text-foreground/75"
											>
												{paragraph}
											</p>
										))}
									</div>
								</div>
							</div>
							<div className="pt-8 shrink-0 flex items-center justify-end gap-3">
								<GlassButton size="sm" asChild>
									<a
										href={siteConfig.links.twitter}
										target="_blank"
										rel="noopener noreferrer"
									>
										Follow Me
									</a>
								</GlassButton>
								<GlassButton
									size="sm"
									material="tinted"
									className="bg-foreground text-background"
									asChild
								>
									<a href={`mailto:${siteConfig.contact.email}`}>
										Build Something Together <LucideMail className="size-3.5" />
									</a>
								</GlassButton>
							</div>
						</div>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
