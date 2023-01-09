import { Footer } from "../../components/layout/footer/Footer";
import { CategorySurrounding } from "../../components/shared/Category/CategorySurrounding";
import { CategoryTopic } from "../../components/shared/Category/CategoryTopic";
import { Divider } from "../../components/shared/Divider";
import { TextContainer } from "../../components/shared/TextContainer/TextContainer";
import Images from "../../utils/ImageBarrel";
import "../Page.css";
import "./HowWeDoPage.css";

export function HowWeDoPage() {
	return (
		<section className="px-8 lg:flex lg:flex-col lg: justify-center lg:items-center">
			<h1 className="title">Como fazemos</h1>

			<div className="flex flex-col items-center">
				<div className="lg:w-[61%]">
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
				</div>
			</div>

			<div className="howwedo-grid">
				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
					style="blue"
				/>

				<img className="page-image" loading="lazy" src={Images.img_planejando} />

				<TextContainer
					title="Título"
					description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups. and publishing industries for previewing layouts"
					style="purple"
				/>

				<img className="page-image" loading="lazy" src={Images.img_mesa_trabalho} />
			</div>

			<Divider className="sm:w-[61%] px-16" color="t-blue" />

			<Footer className="w-full" />
		</section>
	);
}
