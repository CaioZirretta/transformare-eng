import { Footer } from "../../components/layout/footer/Footer";
import { Divider } from "../../components/shared/Divider";
import { TextContainer } from "../../components/shared/TextContainer/TextContainer";
import Images from "../../utils/ImageBarrel";
import "../Page.css";
import "./AboutUsPage.css";

export function AboutUsPage() {
	return (
		<section className="px-8 flex flex-col lg:px-0 lg:mb-24 items-center">
			<h1 className="title my-16">A Transformare</h1>

			<div className="aboutus-grid">
				<TextContainer
					description="Linhas que transformam e contam novas histórias."
					descriptionTextSize="3xl" // Lorem ipsum is placeholder text commonly used in the graphic
					style="blue"
					className="page-text-container"
				/>

				<img className="page-image" loading="lazy" src={Images.img_socios} />

				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups"
					style="purple"
					className="page-text-container"
				/>

				<img className="page-image" loading="lazy" src={Images.img_conversando} />

				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
					style="blue"
					className="page-text-container"
				/>

				<img className="page-image" loading="lazy" src={Images.img_capacete} />

				<TextContainer
					title="Larissa Britto"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts."
					style="black"
					className="page-text-container"
				/>

				<img className="page-image" loading="lazy" src={Images.img_larissa} />

				<TextContainer
					title="Danilo Martins"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts."
					style="beige"
					className="page-text-container"
				/>

				<img className="page-image" loading="lazy" src={Images.img_danilo} />
			</div>

			<Divider className="mt-12" color="t-blue" />

			<Footer />
		</section>
	);
}
