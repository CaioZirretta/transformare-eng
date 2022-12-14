import { CaretUp } from "phosphor-react";

export function HomeButton() {
	return (
		<a href="#" className="home-button rounded-full p-2 fixed bottom-6 right-6 text-t-white bg-t-blue z-50 opacity-0 transition-opacity">
			<CaretUp size={36}></CaretUp>
		</a>
	);
}
