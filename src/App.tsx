import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Header, WhatsAppButton } from "./components";
import { AboutUsPage } from "./pages/AboutUs/AboutUsPage";
import { ContactPage } from "./pages/Contact/ContactPage";
import { HomePage } from "./pages/Home/HomePage";
import { HowWeDoPage } from "./pages/HowWeDo/HowWeDoPage";
import { PortfolioPage } from "./pages/Portfolio/PortfolioPage";
import { ScrollToTop } from "./utils/ScrollToTop";
import "./main.css";

function App() {
    return (
        <Router>
            <Header/>
            <ScrollToTop/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/index.html" element={<HomePage/>}/>
                <Route path="/aboutus" element={<AboutUsPage/>}/>
                <Route path="/howwedo" element={<HowWeDoPage/>}/>
                <Route path="/portfolio" element={<PortfolioPage/>}/>
                <Route path="/contact" element={<ContactPage/>}/>
            </Routes>

            {window.innerWidth > 1024 && <WhatsAppButton></WhatsAppButton>}
        </Router>
    );
}

export default App;
