import { AboutUsSection } from "../sections/AboutUs/AboutUsSection";
import { ContactSection } from "../sections/Contact/ContactSection";
import { IntroSection } from "../sections/Intro/IntroSection";
import { PortfolioSection } from "../sections/Portfolio/PortfolioSection";
import { HowWeDoSection } from "../sections/HowWeDo/HowWeDoSection";
import { Divider } from "../layout/Divider";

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
