import { TextContainer } from "../../shared/TextContainer";
import Images from "../../../utils/ImageBarrel"
import "./HowWeDoSection.css";

export function HowWeDoSection() {
	function ourServices(){
		return;
	}

	return (
		<section id="howwedo" className="flex flex-col items-center justify-center px-5 my-16">
			<div className="container-title-howwedo md:mb-20">
				<h2 className="text-t-black">Como fazemos</h2>
			</div>
			
			<div className="flex flex-col md:flex-row ">
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
					style="transparent"
					button
					buttonTitle="Nossos Serviços"
					buttonColor="blue"
					redirectUrl="/aboutus"
				></TextContainer>
				<img className="h-88 w-88 object-cover" src={Images.img_mesa_trabalho} alt="" />
			</div>
		</section>
	);
}
