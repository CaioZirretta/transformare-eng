import { Link } from "react-router-dom";
import { TextContainer } from "../../layout/TextContainer";
import "./AboutUsSection.css";

export function AboutUsSection() {
	function KnowMore() {
	}

	return (
		<section id="aboutus" className="flex flex-col items-center justify-center px-8 w-fit">
			<div className="w-fit">
				<div className="container-title-about">
					<h2 className="w-fit text-t-black">A Transformare</h2>
				</div>

				<div className="container-subitems">
					<TextContainer
						title="Título"
						description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for
							previewing layouts."
						textColor="t-white"
						backgroundColor="t-blue"
					></TextContainer>

					<div className="container-subitems-image">
						<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
					</div>
				</div>
			</div>

			<div className="w-fit">
				<div className="container-subitems flex-col-reverse">
					<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
					<TextContainer
						title="Título"
						description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
						textColor="t-white"
						backgroundColor="t-blue"
						buttonAction="redirect"
						redirectUrl="/aboutus"
						buttonTitle="Saiba mais"
					></TextContainer>
				</div>
			</div>
		</section>
	);
}
