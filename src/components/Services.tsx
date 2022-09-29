import "../styles/Services.css";

export function Services() {
	return (
		<section className="flex flex-col items-center justify-center bg-t-beige py-8 mb-8 ">
			<div className="text-3xl font-bold w-full flex justify-center mt-0 mb-8">
				<h2 className="text-t-black">Serviços</h2>
			</div>
			<div className="flex flex-col md:flex-row gap-8 w-72 md:w-96">
				<div className="bg-t-blue rounded shadow-t-sm-black">img</div>
				<div className="bg-t-gray rounded py-4 px-6 flex flex-col gap-2 w-full shadow-t-sm-gray">
					<div className="item h-48">Texto</div>
					<button className="item bg-t-black text-t-white">Botão</button>
				</div>
			</div>
		</section>
	);
}
