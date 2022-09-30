import { Fade } from "react-awesome-reveal";
import "./../styles/AboutUs.css";

export function AboutUs() {
	return (
		<section className="flex flex-col items-center justify-center bg-t-beige py-8 mb-8 gap-8">
			<div className="w-fit">
				<div className="container-title">
					<h2 className="w-fit text-t-black">Quem Somos</h2>
				</div>
				<div className="container-subitems">
					<div className="container-subitems-text">
						<h3>Subtítulo</h3>
						<div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio facilis commodi aliquam itaque repellat dolores?</div>
						<button>Botão</button>
					</div>
					<div className="container-subitems-image">
						<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
					</div>
				</div>
			</div>

			<div className="w-fit">
				<div className="container-title">
					<h2 className="w-fit text-t-black">Como Fazemos</h2>
				</div>
				<div className="container-subitems">
					<Fade direction="left" className="container-subitems-image">
						<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
					</Fade>
					<Fade direction="right">
						<div className="container-subitems-text">
							<h3>Subtítulo</h3>
							<div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam, odit. Facilis repellendus sit libero ut!</div>
							<button>Botão</button>
						</div>
					</Fade>
				</div>
			</div>
		</section>
	);
}
