import {
	AboutUsSection,
	IntroSection,
	PortfolioSection,
	HowWeDoSection,
	Divider,
	Footer
} from "../../components";

export function HomePage() {
	return (
		<>
			<IntroSection></IntroSection>
			<AboutUsSection></AboutUsSection>
			<HowWeDoSection></HowWeDoSection>
			<PortfolioSection></PortfolioSection>

			<Divider className="w-[80%] lg:w-[82%]" color="t-blue" />
			
			<div className="flex flex-center mx-8">
				<Footer />
			</div>
		</>
	);
}
