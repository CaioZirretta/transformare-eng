import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Header } from "./components/layout/header/Header";
import { HomeButton } from "./components/layout/HomeButton";
import { AboutUs } from "./components/pages/AboutUs";
import { Contact } from "./components/pages/Contact";
import { Home } from "./components/pages/Home";
import { Portfolio } from "./components/pages/Portfolio";
import "./styles/main.css";

function App() {
	return (
		<>
			<Header />
			{window.innerWidth > 768 ? <HomeButton></HomeButton> : null}
			<Router>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/aboutus" element={<AboutUs />} />
					<Route path="/contact" element={<Portfolio />} />
				</Routes>
			</Router>
		</>
	);
}

export default App;
