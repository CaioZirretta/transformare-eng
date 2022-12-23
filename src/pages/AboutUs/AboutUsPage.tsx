import { TextContainer } from "../../components/shared/TextContainer";
import Images from "../../utils/ImageBarrel";
import "./AboutUsPage.css";

export function AboutUsPage() {
	return (
		<section className="px-8 flex flex-col">
			<h1 className="py-16 text-center text-3xl">
				<strong>A Transformare</strong>
			</h1>

			<div className="aboutus-page-container">
				<TextContainer 
					description="Linhas que transformam e contam novas histórias." 
					descriptionTextSize="3xl" 
					style="blue" 
					className="aboutus-page-text-container" />
				<img className="aboutus-page-image" loading="lazy" src={Images.img_socios} alt="foto_socios" />
			</div>

			<div className="aboutus-page-container lg:flex-row-reverse">
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups"
					style="purple"
					className="aboutus-page-text-container"
				/>
				<img className="aboutus-page-image" loading="lazy" src={Images.img_conversando} alt="foto_socios" />
			</div>

			<div className="aboutus-page-container">
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
					style="blue"
					className="aboutus-page-text-container"
				/>
				<img className="aboutus-page-image" loading="lazy" src={Images.img_capacete} alt="foto_capacete" />
			</div>

			<div className="aboutus-page-container lg:flex-row-reverse">
				<TextContainer
					title="Larissa Britto"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts."
					style="black"
					className="aboutus-page-text-container"
				/>
				<img className="aboutus-page-image" loading="lazy" src={Images.img_larissa} alt="foto_larissa" />
			</div>

			<div className="aboutus-page-container">
				<TextContainer
					title="Danilo Martins"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts."
					style="beige"
					className="aboutus-page-text-container"
				/>
				<img className="aboutus-page-image" loading="lazy" src={Images.img_danilo} alt="foto_danilo" />
			</div>
		</section>
	);
}
