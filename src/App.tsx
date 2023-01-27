import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Header } from "./components/layout/header/Header";
import { HomeButton } from "./components/shared/HomeButton";
import { AboutUsPage } from "./pages/AboutUs/AboutUsPage";
import { ContactPage } from "./pages/ContactPage/ContactPage";
import { HomePage } from "./pages/HomePage";
import { HowWeDoPage } from "./pages/HowWeDo/HowWeDoPage";
import { Portfolio } from "./pages/PortfolioPage/PortfolioPage";
import "./main.css";
import ScrollToTop from "./utils/ScrollToTop";

function App() {
    return (
        <Router>
            <Header/>
            <ScrollToTop />
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/index.html" element={<HomePage/>}/>
                    <Route path="/aboutus" element={<AboutUsPage/>}/>
                    <Route path="/howwedo" element={<HowWeDoPage/>}/>
                    <Route path="/portfolio" element={<Portfolio/>}/>
                    <Route path="/contact" element={<ContactPage/>}/>
                </Routes>

            {window.innerWidth > 1024 && <HomeButton></HomeButton>}
        </Router>
    );
}

export default App;
