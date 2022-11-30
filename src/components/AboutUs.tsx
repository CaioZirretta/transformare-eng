import { Fade } from "react-awesome-reveal";
import { TextContainer } from "./shared/TextContainer";
import "./../styles/AboutUs.css";

export function AboutUs() {
	function KnowMore() {
		return;
	}

	return (
		<section className="flex flex-col items-center justify-center px-8 w-fit">
			<div className="w-fit">
				<div className="container-title-about">
					<h2 className="w-fit text-t-black">A Transformare</h2>
				</div>

				<div className="container-subitems">
					<TextContainer
						title="Título"
						description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for
							previewing layouts."
						background="t-blue"
					></TextContainer>

					<div className="container-subitems-image">
						<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
					</div>
				</div>
			</div>

			<div className="w-fit">
				<div className="container-subitems flex-col-reverse">
					{/* <Fade direction="left" className="container-subitems-image"> */}
					<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
					{/* </Fade> */}
					{/* <Fade direction="right"> */}
					<TextContainer
						title="Título"
						description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
						background="t-dark-purple"
						buttonAction={KnowMore}
						buttonTitle="Saiba mais"
					></TextContainer>
				</div>
			</div>
		</section>
	);
}
