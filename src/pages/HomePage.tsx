import { AboutUsSection } from "../components/sections/AboutUs/AboutUsSection";
import { IntroSection } from "../components/sections/Intro/IntroSection";
import { PortfolioSection } from "../components/sections/Portfolio/PortfolioSection";
import { HowWeDoSection } from "../components/sections/HowWeDo/HowWeDoSection";

export function HomePage() {
	return (
		<>
			<IntroSection></IntroSection>
			<AboutUsSection></AboutUsSection>
			<HowWeDoSection></HowWeDoSection>
			<PortfolioSection></PortfolioSection>
		</>
	);
}
