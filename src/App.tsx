import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Header } from "./components/header/Header";
import { Home } from "./components/Home";
import { HomeButton } from "./components/layout/HomeButton";
import "./styles/main.css";

function App() {
	return (
		<>
			<Header />
			{window.innerWidth > 768 ? <HomeButton></HomeButton> : null}
			<Router>
				<Home />
				<Routes>
					<Route path="/" element={<Home />} />
				</Routes>
			</Router>
		</>
	);
}

export default App;
