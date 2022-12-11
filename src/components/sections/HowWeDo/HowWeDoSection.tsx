import "./HowWeDoSection.css";
import { TextContainer } from "../../layout/TextContainer";

export function HowWeDoSection() {
	function ourServices(){
		return;
	}

	return (
		<section id="howwedo" className="flex flex-col items-center justify-center px-8 my-16">
			<div className="container-title-howwedo">
				<h2 className="text-t-black">Como fazemos</h2>
			</div>
			
			<div className="flex flex-col md:flex-row md:w-[66%]">
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
					backgroundColor="t-white"
					textColor="t-black"
					buttonAction={ourServices}
					buttonTitle="Nossos Serviços"
					buttonColor="blue"
				></TextContainer>
				<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
			</div>
		</section>
	);
}
