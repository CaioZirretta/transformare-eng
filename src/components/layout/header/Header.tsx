import { CaretUp, List } from "phosphor-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { debounce } from "../../../utils/debounce";
import LogoMiniWhite from "./../../../assets/visual-identity/logo-mini-white.png";
import LogoWhite from "./../../../assets/visual-identity/logo-white.png";
import "./Header.css";

export function Header() {
	const [width, setWidth] = useState<Number>(window.innerWidth);
	const [menuListShow, setMenuListShow] = useState<boolean>(false);

	useEffect(() => {
		//  * checar debounce
		window.addEventListener("resize", () => {
			debounce(() => setWidth(window.innerWidth), 4);
		});
		return () => {
			// * checar debounce
			window.removeEventListener("resize", () => {
				debounce(() => setWidth(window.innerWidth));
			});
		};
	});

	useEffect(() => {
		window.addEventListener(
			"scroll",
			debounce(() => handleScroll(), 4)
		);

		return () => {
			window.removeEventListener(
				"scroll",
				debounce(() => handleScroll(), 4)
			);
		};
	});

	function handleScroll() {
		// const scroll = window.scrollY;
		// const header = document.querySelector("#header")!;
		// const logo = document.querySelector(".logo")!;
		// const aboutUs = document.querySelector("#aboutus")!;
		// const homeButton = document.querySelector(".home-button")!;
		// if (width > 768) {
		// 	if (scroll >= 106) {
		// 		header.classList.add("sticky");
		// 		logo.classList.add("hidden");
		// 		aboutUs.classList.add("scroll");
		// 		homeButton.classList.add("show");
		// 	} else {
		// 		header.classList.remove("sticky");
		// 		logo.classList.remove("hidden");
		// 		aboutUs.classList.remove("scroll");
		// 		homeButton.classList.remove("show");
		// 	}
		// } else {
		// 	if (scroll >= 0) {
		// 		header.classList.add("sticky");
		// 		aboutUs.classList.add("scroll");
		// 	} else {
		// 		header.classList.remove("sticky");
		// 		aboutUs.classList.remove("scroll");
		// 	}
		// }
	}

	function handleMenuList() {
		setMenuListShow(!menuListShow);
		lockScroll();
	}

	function handleTranslate() {
		width < 768 ? (menuListShow ? "-translate-y-0" : "-translate-y-full") : null;
	}

	function lockScroll() {
		if (width < 768) {
			document.body.style.overflow ? (document.body.style.overflow = "") : (document.body.style.overflow = "hidden");
		}
	}

	return (
		<>
			<div className="header-top-text z-50">
				<h2>Olá, solicite seu orçamento!</h2>
			</div>

			<header id="header" className="header z-50">
				{menuListShow ? null : (
					<a className="flex justify-evenly" href="#">
						<img className="header-img" src={width > 768 ? LogoWhite : LogoMiniWhite} alt="" />
					</a>
				)}

				<button
					onClick={() => {
						handleMenuList();
					}}
					type="button"
					className={`p-2 fixed top-14 right-2 text-t-white z-20 rounded-lg transition-all md:hidden
				${menuListShow ? "rotate-180" : ""}`}
				>
					{menuListShow ? <CaretUp size={32}></CaretUp> : <List size={32}></List>}
				</button>

				{menuListShow || width >= 768 ? (
					<ul className={`sm:${handleTranslate()} list z-10`}>
						<Link to="/" className="list-element" onClick={handleMenuList}>
							<span>Home</span>
						</Link>
						<Link to="/aboutus" className="list-element" onClick={handleMenuList}>
							<span>A Transformare</span>
						</Link>
						<Link to="/howwedo" className="list-element" onClick={handleMenuList}>
							Como fazemos
						</Link>
						<Link to="/portfolio" className="list-element" onClick={handleMenuList}>
							<span>Portfólio</span>
						</Link>
						<Link to="/contact" className="list-element" onClick={handleMenuList}>
							<span>Contato</span>
						</Link>
					</ul>
				) : null}
			</header>
		</>
	);
}
