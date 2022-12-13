import foto_mesa_trabalho from "../../assets/howwedo/img_mesa_trabalho.jpg";
import foto_planejando from "../../assets/howwedo/img_planejando.jpg";
import { TextContainer } from "../../components/layout/TextContainer";

export function HowWeDoPage() {
	return (
		<section className="px-8">
			<h1 className="py-16 text-center text-3xl">
				<strong>Como fazemos</strong>
			</h1>

			<TextContainer
				title="Título"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
				style="blue"
			/>

			<img className="aboutus-image" loading="lazy" src={foto_planejando} alt="foto_socios" />

			<TextContainer
				title="Título"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
				style="purple"
			/>

			<img className="aboutus-image mb-20" loading="lazy" src={foto_mesa_trabalho} alt="foto_socios" />
		</section>
	);
}
