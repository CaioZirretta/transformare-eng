export function IntroSection() {
	const width = window.innerWidth;

	return (
		<section id="#intro" className="h-[86vh] bg-intro-base bg-cover text-t-white flex items-center justify-around py-[70%] lg:py-[17%]">
			<h1 className={`w-[75%] text-center text-4xl`}>
				<div className="">
					Linhas que <strong>transformam </strong>
					{width < 1024 ? (
						<>
							<br />
							<span>e contam</span>
							<br />
						</>
					) : (
						<>
							<br />e contam
						</>
					)}
					<strong> novas histórias</strong>
				</div>
			</h1>
		</section>
	);
}
