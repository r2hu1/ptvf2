"use client";

import { LayoutGroup } from "framer-motion";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SideHustles } from "@/components/sidehustles";
import { Preloader } from "@/components/preloader";
import WorkingExperience from "@/components/working";
import { Footer } from "@/components/footer";
import { SectionNavigation } from "@/components/section-nav";
import SideRays from "@/components/SideRays";

export default function Home() {
	return (
		<LayoutGroup>
			<Preloader />
			<SectionNavigation />
			<main className="relative min-h-screen py-20 sm:pt-20 pt-8 sm:px-6 lg:px-8">
				<div className="relative z-10 max-w-3xl space-y-18 mx-auto sm:overflow-hidden">
					<Header />
					<Hero />
					<WorkingExperience />
					<SideHustles />
					<Projects />
					<Footer />
				</div>
				<div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[50vh] sm:h-screen">
					<SideRays
						rayColor1="#d8a8e2"
						rayColor2="#96c8ff"
						origin="top-left"
						speed={2.5}
						intensity={2}
						spread={2}
						density={5}
						followMouse={true}
					/>
				</div>
			</main>
		</LayoutGroup>
	);
}
