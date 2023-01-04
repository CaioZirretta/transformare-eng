import { TextContainer } from "../../shared/TextContainer/TextContainer";
import Images from "../../../utils/ImageBarrel";
import "./AboutUsSection.css";
import "../Section.css";

export function AboutUsSection() {
	return (
		<section id="aboutus" className="flex flex-col items-center justify-center w-full px-10">
			<div className="text-4xl font-bold w-full flex text-center my-16 justify-center lg:my-20">
				<h2 className="w-full text-t-black">A Transformare</h2>
			</div>

			<div className="lg:w-[60.75%] grid grid-cols-1 grid-rows-4 lg:grid-cols-2 lg:grid-rows-2">
				{/* <div className="container-subitems"> */}
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for
							previewing layouts."
					style="blue"
					className="section-text-ontainer"
				></TextContainer>

				{/* <div className="container-subitems-image"> */}
				<img className="section-image" src={Images.img_conversando} alt="" />
				{/* </div> */}
				{/* </div> */}

				{/* <div className="container-subitems flex-col-reverse lg:flex-row"> */}
				{/* <div className="container-subitems-image"> */}
				<img className="section-image" src={Images.img_socios} alt="" />
				{/* </div> */}
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
					style="purple"
					className=" section-text-ontainer"
					button
					redirectUrl="/aboutus"
					buttonTitle="Saiba mais"
				></TextContainer>
			</div>
			{/* </div> */}
		</section>
	);
}
