import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Divider } from "./components/shared/Divider";
import { Footer } from "./components/layout/footer/Footer";
import { Header } from "./components/layout/header/Header";
import { HomeButton } from "./components/shared/HomeButton";
import { AboutUsPage } from "./pages/AboutUs/AboutUsPage";
import { ContactPage } from "./pages/ContactPage/ContactPage";
import { HomePage } from "./pages/HomePage";
import { HowWeDoPage } from "./pages/HowWeDo/HowWeDoPage";
import { Portfolio } from "./pages/PortfolioPage/PortfolioPage";
import "./styles/main.css";

function App() {
	return (
		<Router>
			<Header />
			
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/contact" element={<ContactPage />} />
				<Route path="/aboutus" element={<AboutUsPage />} />
				<Route path="/howwedo" element={<HowWeDoPage />} />
				<Route path="/portfolio" element={<Portfolio />} />
			</Routes>

			{window.innerWidth > 720 ? <HomeButton></HomeButton> : null}

			<Divider color="t-blue" />

			<Footer />
		</Router>
	);
}

export default App;
