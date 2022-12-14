import Images from "../../utils/ImageBarrel"
import { CategorySurrounding } from "../../components/shared/category/CategorySurrounding";
import { CategoryTopic } from "../../components/shared/category/CategoryTopic";
import { TextContainer } from "../../components/shared/TextContainer";

export function HowWeDoPage() {
	return (
		<section className="px-8">
			<h1 className="py-16 text-center text-4xl">
				<strong>Como fazemos</strong>
			</h1>
			<div className="mt-8"></div>
			<CategorySurrounding start />
			<CategoryTopic
				number="01"
				title="Exemplo de título para categoria"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
			/>
			<CategoryTopic
				number="02"
				title="Exemplo de título para categoria"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
			/>
			<CategorySurrounding end />
			
			<div className="mb-20"></div>

			<TextContainer
				title="Título"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
				style="blue"
			/>

			<img className="aboutus-image" loading="lazy" src={Images.img_socios} alt="foto_socios" />

			<TextContainer
				title="Título"
				description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
				style="purple"
			/>

			<img className="aboutus-image mb-20" loading="lazy" src={Images.img_socios} alt="foto_socios" />
		</section>
	);
}
