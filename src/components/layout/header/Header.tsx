import { CaretUp, List } from "phosphor-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { debounce } from "../../../utils/debounce";
import LogoMiniWhite from "/identity/logo-mini-white.png";
import "./Header.css";

export function Header() {
	const [width, setWidth] = useState<Number>(window.innerWidth);
	const [menuListShow, setMenuListShow] = useState<boolean>(false);

	useEffect(() => {
		window.addEventListener("resize", () => {
			setWidth(window.innerWidth);
		});
		return () => {
			window.removeEventListener("resize", () => {
				setWidth(window.innerWidth);
			});
		};
	});

	useEffect(() => {
		window.addEventListener(
			"scroll",
			debounce(() => handleScroll(), 3)
		);

		return () => {
			window.removeEventListener(
				"scroll",
				debounce(() => handleScroll(), 3)
			);
		};
	});

	function handleScroll() {
		// const scroll = window.scrollY;
		// const homeButton = document.querySelector(".home-button");
		// const header = document.querySelector("#header");
		// if (width > 720) {
		// 	header!.classList.add("fixed");
		// 	if (scroll >= 106) {
		// 		homeButton!.classList.add("show");
		// 	} else {
		// 		homeButton!.classList.remove("show");
		// 	}
		// }
	}

	function showMenuList() {
		setMenuListShow(!menuListShow);
		lockScroll();
	}

	function handleTranslate() {
		width < 720 ? (menuListShow ? "-translate-y-0" : "-translate-y-full") : null;
	}

	function lockScroll() {
		if (width < 720) {
			document.body.style.overflow ? (document.body.style.overflow = "") : (document.body.style.overflow = "hidden");
		}
	}

	return (
		<>
			<div className="header-top-text z-50">
				<h2>Olá, solicite seu orçamento!</h2>
			</div>

			<header id="header" className="header z-50">
				{/* Logo */}

				{menuListShow ? null : (
					<a className="flex justify-evenly" href="#">
						<img className="header-img" src={LogoMiniWhite} alt="" />
					</a>
				)}

				{/* Botão de exibir o menu */}
				<button
					onClick={() => {
						showMenuList();
					}}
					type="button"
					className={`p-2 fixed top-14 right-2 text-t-white z-20 rounded-lg transition-all lg:hidden
				${menuListShow ? "rotate-180" : ""}`}
				>
					{menuListShow ? <CaretUp size={32}></CaretUp> : <List size={32}></List>}
				</button>

				{/* Lista do Menu */}

				{menuListShow || width >= 720 ? (
					<ul className={`sm:${handleTranslate()} list z-10`}>
						<Link to="/" className="list-element" onClick={showMenuList}>
							<span>Home</span>
						</Link>
						<Link to="/aboutus" className="list-element" onClick={showMenuList}>
							<span>A Transformare</span>
						</Link>
						<Link to="/howwedo" className="list-element" onClick={showMenuList}>
							Como fazemos
						</Link>
						<Link to="/portfolio" className="list-element" onClick={showMenuList}>
							<span>Portfólio</span>
						</Link>
						<Link to="/contact" className="list-element" onClick={showMenuList}>
							<span>Contato</span>
						</Link>
					</ul>
				) : null}
			</header>
		</>
	);
}
