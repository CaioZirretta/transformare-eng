import "./../styles/AboutUs.css";

export function AboutUs() {
	return (
		<section className=" flex flex-col items-center justify-center bg-t-beige pb-8">
			<div className="w-fit">
				<div className="container-title">
					<h2 className="w-fit">Quem Somos</h2>
				</div>
				<div className="container-subitems">
					<div className="container-subitems-text">
						<h3>Subtítulo</h3>
						<div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio facilis commodi aliquam itaque repellat dolores?</div>
						<button>Botão</button>
					</div>
					<div className="container-subitems-image">
						sdadsdsa <img src="" alt="" />
					</div>
				</div>
			</div>

			<div className="w-fit">
				<div className="container-title">
					<h2 className="w-fit">Como Fazemos</h2>
				</div>
				<div className="container-subitems">
					<div className="container-subitems-image">
						{/* <img src="" alt="" /> */}
						adsasdsdaadsa
					</div>
					<div className="container-subitems-text">
						<h3>Subtítulo</h3>
						<div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam, odit. Facilis repellendus sit libero ut!</div>
						<button>Botão</button>
					</div>
				</div>
			</div>
		</section>
	);
}
