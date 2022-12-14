import { TextContainer } from "../../shared/TextContainer";
import Images from "../../../utils/ImageBarrel"
import "./AboutUsSection.css";

export function AboutUsSection() {
	return (
		<section id="aboutus" className="flex flex-col items-center justify-center px-5 w-full ">
			<div className="w-fit">
				<div className="text-4xl font-bold w-full flex text-center my-16 justify-center md:my-20">
					<h2 className="w-full text-t-black">A Transformare</h2>
				</div>

				<div className="container-subitems">
					<TextContainer
						title="Título"
						description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for
							previewing layouts."
						style="blue"
					></TextContainer>

					<div className="container-subitems-image">
						<img src={Images.img_conversando} alt="" />
					</div>
				</div>
			</div>

			<div className="w-fit">
				<div className="container-subitems flex-col-reverse md:flex-row">
					<div className="container-subitems-image">
						<img src={Images.img_socios} alt="" />
					</div>
					<TextContainer
						title="Título"
						description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
						style="purple"
						button
						redirectUrl="/aboutus"
						buttonTitle="Saiba mais"
					></TextContainer>
				</div>
			</div>
		</section>
	);
}
