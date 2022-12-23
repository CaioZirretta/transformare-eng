import { TextContainer } from "../../shared/TextContainer";
import Images from "../../../utils/ImageBarrel";
import "./HowWeDoSection.css";

export function HowWeDoSection() {
	function ourServices() {
		return;
	}

	return (
		<section id="howwedo" className="flex flex-col items-center justify-center px-10 my-16 lg:px-0">
			<div className="container-title-howwedo lg:mb-20">
				<h2 className="text-t-black">Como fazemos</h2>
			</div>

			<div className="flex flex-col justify-center lg:flex-row lg:w-[55.1%] lg:max-w-[44rem]">
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
					style="transparent"
					button
					buttonTitle="Nossos Serviços"
					buttonColor="blue"
					redirectUrl="/aboutus"
					className="lg:w-[50%]"
				></TextContainer>

				<img className="h-88 w-88 object-cover lg:w-[50%]" src={Images.img_mesa_trabalho} alt="" />
			</div>
		</section>
	);
}
