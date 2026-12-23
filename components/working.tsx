"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";

interface RoleDetails {
	title: string;
	company: string;
	location: string;
	type: string;
	period: string;
	bullets: string[];
}

const experienceData: RoleDetails[] = [
	{
		company: "SonarBook",
		title: "Contract Full-Stack Engineer",
		location: "Remote",
		type: "Contract",
		period: "Aug 2026 – Present",
		bullets: [
			"Built a native-first desktop CRM for jewellery retailers (customers, sales, payments, loans, inventory, memberships) from scratch using Tauri, React, and TypeScript.",
			"Architected an offline-first sync engine with local SQLite, bidirectional incremental sync, and versioned records so stores never lose data during network outages.",
			"Implemented idempotent APIs and server-side concurrency checks backed by PostgreSQL to resolve multi-device conflicts cleanly.",
			"Designed the relational database schema, local storage layer, and end-to-end type-safe data flows across the desktop and cloud stack.",
			"Own the full product lifecycle—system architecture, UX, performance optimization, and production deployments.",
		],
	},
	{
		company: "RosterPro",
		title: "Founder & Engineer",
		location: "India, Mumbai",
		type: "Side venture",
		period: "2025 – May 2026 (sold)",
		bullets: [
			"Built, scaled, and sold a full-stack restaurant platform (QR ordering, menus, tables, billing, kitchen workflows, analytics) powering 2,500+ restaurants.",
			"Designed a type-safe monorepo (Next.js, Hono, TypeScript, PostgreSQL, Redis) with shared API contracts, validation schemas, and reusable UI packages.",
			"Engineered authentication, payment integrations, and real-time event streaming for live kitchen and table-order updates.",
			"Implemented Redis caching, media storage, and short-lived device-bound ordering sessions to block unauthorized orders from shared QR links.",
			"Owned product strategy, infrastructure, and customer-driven iteration from initial launch through acquisition.",
		],
	},
	{
		company: "Tayst AI",
		title: "Founding Engineer",
		location: "New York, NY",
		type: "Remote",
		period: "Sept 2025 – May 2026",
		bullets: [
			"Founding engineer who built the backend and microservices stack from zero—database schemas, OAuth/session auth, and type-safe API contracts.",
			"Led end-to-end delivery across backend, frontend (React/Next.js), and microservices for production customer workloads.",
			"Established engineering standards, reviewed pull requests, and mentored junior engineers to keep code quality and velocity high.",
			"Partnered directly with US founders to turn product requirements into technical roadmaps and shipped features on tight timelines.",
			"Owned Vercel and serverless deployment pipelines, maintaining high uptime and reliability for paying customers.",
		],
	},
	{
		company: "Portals",
		title: "Frontend Developer",
		location: "London, UK",
		type: "Remote",
		period: "Feb 2025 – Aug 2025",
		bullets: [
			"Shipped and maintained core platform pages in Next.js, React, TypeScript, and Tailwind CSS.",
			"Integrated internal and third-party REST APIs with resilient loading, error, and edge-case state handling.",
			"Built responsive, accessible UI components that worked consistently across desktop and mobile viewports.",
			"Partnered directly with the founding team on frontend architecture decisions and component structure.",
			"Iterated rapidly on product features based on live user feedback and usability testing.",
		],
	},
	{
		company: "Slate Co-op",
		title: "Frontend Developer",
		location: "Delhi",
		type: "Remote",
		period: "Mar 2024 – Jan 2025",
		bullets: [
			"Built production user interfaces in React and Angular across core product workflows.",
			"Integrated type-safe tRPC and REST endpoints with complete loading, error, and empty states.",
			"Eliminated UI and data-synchronization bugs across existing screens, measurably improving product stability.",
			"Refactored legacy frontend components to improve maintainability and day-to-day usability.",
			"Collaborated with backend engineers to align API contracts and streamline frontend data fetching.",
		],
	},
	{
		company: "Agricart",
		title: "Frontend Developer",
		location: "Mumbai",
		type: "On-site",
		period: "Aug 2023 – Feb 2024",
		bullets: [
			"Developed responsive frontend features in React and Angular for core customer and internal workflows.",
			"Integrated backend services via type-safe tRPC APIs with clean state and error handling.",
			"Polished existing pages and improved layout consistency across the web application.",
			"Diagnosed and resolved cross-page UI and functional bugs across the platform.",
			"Worked closely with the product team to ship incremental improvements on schedule.",
		],
	},
];

export default function WorkingExperience() {
	const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // Default expand the first one

	const toggleExpand = (index: number) => {
		setExpandedIndex(expandedIndex === index ? null : index);
	};

	return (
		<section id="experience" className="p-6 sm:p-8 py-0! bg-background">
			<motion.div
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 1 }}
				transition={{ duration: 0.6 }}
				viewport={{ once: true }}
				className="space-y-6"
			>
				<div>
					<h2 className="text-sm text-foreground font-medium tracking-wider">
						Experience
					</h2>
					<p className="text-xs text-foreground/60 mt-1">
						Professional timeline and work achievements
					</p>
				</div>

				<div className="relative border-l border-border pt-1 pl-5.5 ml-1.5 space-y-8">
					{experienceData.map((role, idx) => {
						const isExpanded = expandedIndex === idx;
						return (
							<div
								key={`${role.company}-${role.period}`}
								className="relative group"
							>
								<div
									className={`absolute -left-[30px] top-1.5 size-3.5 rounded-full border border-foreground/10 bg-background transition-all duration-300 flex items-center justify-center ${
										isExpanded
											? "border-border scale-110"
											: "group-hover:border-foreground/30"
									}`}
								>
									<div
										className={`size-1.5 rounded-full bg-foreground transition-all duration-300 ${
											isExpanded
												? "opacity-100 scale-100"
												: "opacity-30 scale-75"
										}`}
									/>
								</div>

								<div
									onClick={() => toggleExpand(idx)}
									className="cursor-pointer space-y-1.5 p-4 -m-4 -ml-3 rounded-lg hover:bg-secondary/50 transition-all duration-200"
								>
									<div className="flex items-start justify-between gap-4">
										<div>
											<h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-foreground">
												{role.company}
											</h3>
											<p className="text-xs text-foreground/70 font-normal mt-0.5">
												{role.title}
											</p>
										</div>

										<div className="flex flex-col items-end gap-1 shrink-0 text-right">
											<span className="text-[11px] text-foreground/60 flex items-center gap-1">
												<Calendar className="size-2.5" /> {role.period}
											</span>
											<span className="text-[10px] bg-transparent text-foreground/70 px-1.5 py-0.5 rounded-xl border border-border">
												{role.type}, {role.location}
											</span>
										</div>
									</div>

									<AnimatePresence initial={false}>
										{isExpanded && (
											<motion.div
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: "auto", opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.3, ease: "easeInOut" }}
												className="overflow-hidden pt-2"
											>
												<ul className="space-y-1">
													{role.bullets.map((bullet, bIdx) => (
														<li
															key={`${role.company}-${role.period}-${bIdx}`}
															className="text-xs text-foreground/60 leading-relaxed list-none pl-3 relative"
														>
															<span className="absolute left-0 top-2 size-1 rounded-full bg-foreground/30" />
															{bullet}
														</li>
													))}
												</ul>
											</motion.div>
										)}
									</AnimatePresence>
								</div>
							</div>
						);
					})}
				</div>
			</motion.div>
		</section>
	);
}
