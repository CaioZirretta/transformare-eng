import { useEffect, useState } from "react";
import "./IntroSection.css";

export function IntroSection() {
	// const [width, setWidth] = useState<Number>(window.innerWidth);

	const width = window.innerWidth;

	return (
		<section id="#intro" className="bg-t-black text-t-white flex items-center justify-around py-64">
			<h1 className={`w-[75%] text-center text-4xl`}>
				<div className="">
					Linhas que <strong>transformam </strong>
					{width < 720 ? (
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
