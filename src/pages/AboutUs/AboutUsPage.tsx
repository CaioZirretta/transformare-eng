import { TextContainer } from "../../components/shared/TextContainer";
import Images from "../../utils/ImageBarrel";
import "./AboutUsPage.css";

export function AboutUsPage() {
	return (
		<section className="px-8">
			<h1 className="py-16 text-center text-3xl">
				<strong>Portfólio</strong>
			</h1>

			<TextContainer 
				description="Linhas que transformam e contam novas histórias." 
				descriptionTextSize="3xl" 
				style="blue" 
			/>

			<img className="aboutus-image" loading="lazy" src={Images.img_socios} alt="foto_socios" />

			<TextContainer
				title="Título"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups"
				style="purple"
			/>

			<img className="aboutus-image" loading="lazy" src={Images.img_capacete} alt="foto_capacete" />

			<TextContainer
				title="Título"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
				style="blue"
			/>

			<img className="aboutus-image" loading="lazy" src={Images.img_larissa} alt="foto_larissa" />

			<TextContainer
				title="Larissa Britto"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts."
				style="black"
			/>

			<img className="aboutus-image" loading="lazy" src={Images.img_danilo} alt="foto_danilo" />

			<TextContainer
				title="Danilo Martins"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts."
				style="beige"
			/>
		</section>
	);
}
