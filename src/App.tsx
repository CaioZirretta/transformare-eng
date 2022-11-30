import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { HomeButton } from "./components/HomeButton";
import "./styles/main.css";

function App() {
	return (
		<>
			<Header></Header>

			<Home></Home>

			{window.innerWidth > 768 ? <HomeButton></HomeButton> : null}
		</>
	);
}

export default App;
