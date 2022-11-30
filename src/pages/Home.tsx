import { useState } from "react";
import { AboutUs } from "../components/AboutUs";
import { Contact } from "../components/Contact";
import { Intro } from "../components/Intro";
import { Portfolio } from "../components/Portfolio";
import { HowWeDo } from "../components/HowWeDo";

export function Home() {
	const [page, setPage] = useState<string>("");

	function handlePage(option: string) {
		switch (option) {
			case "":
				return;
			case "":
				return;
			case "":
				return;
			case "":
				return;
			case "":
				return;
			default:
				return;
		}
	}

	return (
		<>
			<Intro></Intro>
			<AboutUs></AboutUs>
			<HowWeDo></HowWeDo>
			<Portfolio></Portfolio>
			<Contact></Contact>
		</>
	);
}
