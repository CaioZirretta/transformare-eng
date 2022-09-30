import { CaretUp } from "phosphor-react";
import { AboutUs } from "./components/AboutUs";
import { Contact } from "./components/Contact";
import { Header } from "./components/Header";
import { Portfolio } from "./components/Portfolio";
import { Services } from "./components/Services";
import "./styles/main.css";

function App() {
	return (
		<>
			<div id="header">
				<Header></Header>
			</div>
			<div id="aboutus">
				<AboutUs></AboutUs>
			</div>
			<div id="services">
				<Services></Services>
			</div>
			<div id="portfolio">
				<Portfolio></Portfolio>
			</div>
			<div id="contact">
				<Contact></Contact>
			</div>
			{window.innerWidth > 768 ? <a href="#" className="home-button rounded-full p-2 fixed bottom-6 right-6 text-t-beige bg-t-black z-50 opacity-0 transition-opacity">
				<CaretUp size={36}></CaretUp>
			</a> : null}
		</>
	);
}

export default App;
