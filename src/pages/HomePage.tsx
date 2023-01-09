import { AboutUsSection } from "../components/sections/AboutUs/AboutUsSection";
import { IntroSection } from "../components/sections/Intro/IntroSection";
import { PortfolioSection } from "../components/sections/Portfolio/PortfolioSection";
import { HowWeDoSection } from "../components/sections/HowWeDo/HowWeDoSection";
import { Footer } from "../components/layout/footer/Footer";
import { Divider } from "../components/shared/Divider";

export function HomePage() {
	return (
		<>
			<IntroSection></IntroSection>
			<AboutUsSection></AboutUsSection>
			<HowWeDoSection></HowWeDoSection>
			<PortfolioSection></PortfolioSection>

			<Divider className="w-[82%]" color="t-blue" />

			<Footer />
		</>
	);
}
