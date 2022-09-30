import { Fade } from "react-awesome-reveal";
import "../styles/Services.css";

export function Services() {
	return (
		<section className="flex flex-col items-center justify-center bg-t-beige py-8 mb-8 ">
			<Fade className="text-3xl font-bold w-full flex justify-center mt-0 mb-8">
				<h2 className="text-t-black">Serviços</h2>
			</Fade>
			<div className="flex flex-col md:flex-row gap-8 w-72 md:w-[66%]">
				<Fade direction="left" duration={500} className="bg-t-blue rounded shadow-t-sm-black">
					<img src="https://guiadoestudante.abril.com.br/wp-content/uploads/sites/4/2016/12/engenharia-civil-obras-1024x683.jpg" alt="" />
				</Fade>
				<Fade direction="right" duration={500} className="bg-t-gray rounded py-4 px-6 flex flex-col gap-2 w-full shadow-t-sm-gray">
					<div className="h-full flex flex-col justify-between">
						<div className="item">
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores iste, quisquam quidem hic earum culpa quos dignissimos fugiat eos dolor dolorum at! Ad placeat ducimus
							illo, officia similique laboriosam laudantium.
						</div>
						<button className="item bg-t-black text-t-white w-full">Botão</button>
					</div>
				</Fade>
			</div>
		</section>
	);
}
