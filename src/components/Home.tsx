import { useState } from "react";
import { AboutUs } from "./sections/AboutUs/AboutUs";
import { Contact } from "./sections/Contact/Contact";
import { Intro } from "./sections/Intro/Intro";
import { Portfolio } from "./sections/Portfolio/Portfolio";
import { HowWeDo } from "./sections/HowWeDo/HowWeDo";
import { Divider } from "./shared/Divider";

export function Home() {
	// const [page, setPage] = useState<string>("");

	// function handlePage(option: string) {
	// 	switch (option) {
	// 		case "":
	// 			return;
	// 		case "":
	// 			return;
	// 		case "":
	// 			return;
	// 		case "":
	// 			return;
	// 		case "":
	// 			return;
	// 		default:
	// 			return;
	// 	}
	// }

	return (
		<>
			<Intro></Intro>
			<AboutUs></AboutUs>
			<HowWeDo></HowWeDo>
			<Portfolio></Portfolio>

			<Divider color="t-blue"></Divider>

			<Contact></Contact>
		</>
	);
}
