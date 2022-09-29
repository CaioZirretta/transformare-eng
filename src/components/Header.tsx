import { useState } from "react";
import "../styles/Header.css";
import { CaretDown, CaretUp } from "phosphor-react";

export function Header() {
	const [width, setWidth] = useState<Number>(window.innerWidth);
	const [height, setHeigth] = useState<Number>(window.innerHeight);
	const [menuListShow, setMenuListShow] = useState<boolean>(false);

	window.addEventListener("resize", () => {
		// debounce
		setWidth(window.innerWidth);
		setHeigth(window.innerHeight);
	});

	function handleMenuList() {
		setMenuListShow(!menuListShow);
	}

	function handleTranslate() {
		console.log(width, menuListShow);
		width < 768 ? (menuListShow ? "-translate-y-0" : "-translate-y-full") : null;
	}

	return (
		<header className="header">
			{menuListShow ? null : (
				<div className="flex justify-between">
					<img className="header-img" src={width > 768 ? "/logo-beige.png" : "/logo-mini-beige.png"} alt="" />
				</div>
			)}

			<button
				onClick={() => {
					handleMenuList();
				}}
				type="button"
				className={`p-2 fixed top-4 right-2 text-t-beige z-10 rounded-lg hover:bg-t-beige hover:text-t-black transition-all md:hidden
				${menuListShow ? "" : "rotate-180"}`}
			>
				<CaretDown size={24}></CaretDown>
			</button>

			{/* Ajeitar animação de translate */}

			{menuListShow || width >= 768 ? (
				<ul className={`sm:${handleTranslate()} list`}>
					<a className="list-element" href="#header">
						Home
					</a>
					<a className="list-element" href="#aboutus">
						Quem somos
					</a>
					<a className="list-element" href="#aboutus">
						Como fazemos
					</a>
					<a className="list-element" href="#services">
						Serviços
					</a>
					<a className="list-element" href="#portfolio">
						Portfólio
					</a>
					<a className="list-element" href="#contact">
						Contato
					</a>
				</ul>
			) : null}
		</header>
	);
}
