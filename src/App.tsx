import { Header } from "./components/header/Header";
import { Home } from "./components/Home";
import { HomeButton } from "./components/shared/HomeButton";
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
