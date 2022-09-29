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
		</>
	);
}

export default App;
