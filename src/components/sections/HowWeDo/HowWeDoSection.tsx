import { TextContainer } from "../../shared/TextContainer/TextContainer";
import Images from "../../../assets/img/LayoutImages";
import "./HowWeDoSection.css";

export function HowWeDoSection() {
	function ourServices() {
		return;
	}

	return (
		<section id="howwedo" className="flex flex-col items-center justify-center px-10 my-16 lg:px-0">
			<div className="container-title-howwedo lg:mb-20">
				<h2 className="text-t-black title">Como fazemos</h2>
			</div>

			<div className="lg:w-[60.75%] grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
				<TextContainer
					title="CLAREZA NOS PROCESSOS"
					description="Construção ou reforma, temos um
								processo construtivo direto,
								descomplicado e transparente.
								Gestão eficiente, simplificada e
								de qualidade, buscando os
								melhores resultados."
					style="transparent"
					button
					buttonTitle="Nossos Serviços"
					buttonColor="blue"
					redirectUrl="/aboutus"
					className="section-text-container"
				></TextContainer>

				<img className="section-image" src={Images.img_mesa_trabalho} alt="" />
			</div>
		</section>
	);
}
