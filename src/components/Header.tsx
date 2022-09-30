import { useEffect, useState } from "react";
import "../styles/Header.css";
import { CaretDown } from "phosphor-react";
import { debounce } from "../utils/debounce";

export function Header() {
	const [width, setWidth] = useState<Number>(window.innerWidth);
	const [menuListShow, setMenuListShow] = useState<boolean>(false);

	useEffect(() => {
		window.addEventListener("resize", () => {
			// debounce
			setWidth(window.innerWidth);
		});
		return () => {
			window.removeEventListener("resize", () => {
				// debounce
				setWidth(window.innerWidth);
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
		const scroll = window.scrollY;
		const header = document.querySelector("#header")!;
		const logo = document.querySelector(".logo")!;
		const aboutUs = document.querySelector("#aboutus")!;
		const homeButton = document.querySelector(".home-button")!;

		if (width > 768) {
			if (scroll >= 106) {
				header.classList.add("sticky");
				logo.classList.add("hidden");
				aboutUs.classList.add("scroll");
				homeButton.classList.add("show");
			} else {
				header.classList.remove("sticky");
				logo.classList.remove("hidden");
				aboutUs.classList.remove("scroll");
				homeButton.classList.remove("show");
			}
		} else {
			if (scroll >= 0) {
				header.classList.add("sticky");
				aboutUs.classList.add("scroll");
			} else {
				header.classList.remove("sticky");
				aboutUs.classList.remove("scroll");
			}
		}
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
		<header id="header" className="header">
			{menuListShow ? null : (
				<a className="logo flex justify-between" href="#">
					<img className="header-img" src={width > 768 ? "/logo-beige.png" : "/logo-mini-beige.png"} alt="" />
				</a>
			)}

			<button
				onClick={() => {
					handleMenuList();
				}}
				type="button"
				className={`bg-t-black p-2 fixed top-4 right-2 text-t-beige z-20 rounded-lg hover:bg-t-beige hover:text-t-black transition-all md:hidden
				${menuListShow ? "" : "rotate-180"}`}
			>
				<CaretDown size={24}></CaretDown>
			</button>

			{/* Ajeitar animação de translate */}

			{menuListShow || width >= 768 ? (
				<ul className={`sm:${handleTranslate()} list z-10`}>
					<a className="list-element" href="#aboutus" onClick={handleMenuList}>
						Quem somos
					</a>
					<a className="list-element" href="#aboutus" onClick={handleMenuList}>
						Como fazemos
					</a>
					<a className="list-element" href="#services" onClick={handleMenuList}>
						Serviços
					</a>
					<a className="list-element" href="#portfolio" onClick={handleMenuList}>
						Portfólio
					</a>
					<a className="list-element" href="#contact" onClick={handleMenuList}>
						Contato
					</a>
				</ul>
			) : null}
		</header>
	);
}
