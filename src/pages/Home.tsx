import { AboutUsSection } from "../components/sections/AboutUs/AboutUsSection";
import { ContactSection } from "../components/sections/Contact/ContactSection";
import { IntroSection } from "../components/sections/Intro/IntroSection";
import { PortfolioSection } from "../components/sections/Portfolio/PortfolioSection";
import { HowWeDoSection } from "../components/sections/HowWeDo/HowWeDoSection";
import { Divider } from "../components/layout/Divider";

export function Home() {
	return (
		<>
			<IntroSection></IntroSection>
			<AboutUsSection></AboutUsSection>
			<HowWeDoSection></HowWeDoSection>
			<PortfolioSection></PortfolioSection>

			<Divider color="t-blue"></Divider>

			<ContactSection title></ContactSection>
		</>
	);
}
