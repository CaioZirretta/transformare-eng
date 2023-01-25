import { CaretUp, List } from "phosphor-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LogoMiniWhite from "/identity/logo-mini-white.png";
import "./Header.css";

export function Header() {
    const [width, setWidth] = useState<Number>(window.innerWidth);
    const [showMenu, setShowMenu] = useState<boolean>(false);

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

    function showMenuList() {
        setShowMenu(!showMenu);

        if (width < 1024) {
            lockScroll();
        }
    }

    function handleTranslate() {
        return showMenu ? "-translate-y-0" : "-translate-y-full";
    }

    function lockScroll() {
        document.querySelector("body")!.classList.toggle("lock-scroll");
    }

    return (
        <>
            <div
                className="fixed top-0 left-0 w-full flex justify-center items-center bg-t-dark-purple text-t-white h-10 z-50 cursor-default">
                <h2>Olá, solicite seu orçamento!</h2>
            </div>

            <header id="header"
                    className="bg-t-blue fixed w-full top-10 left-0 p-4 z-50 text-t-white min-h-20 lg:gap-8 lg:flex lg:items-center">
                {showMenu && width < 1024 && (
                    <Link to="/" className="flex justify-evenly lg:justify-end lg:w-[20%]">
                        <img className=" h-14 my-2 lg:w-12" src={LogoMiniWhite} alt=""/>
                    </Link>
                )}

                {width >= 1024 &&
                    <Link to="/" className="flex justify-evenly lg:justify-end lg:w-[20%]">
                        <img className=" h-14 my-2 lg:w-12" src={LogoMiniWhite} alt=""/>
                    </Link>
                }

                <button
                    onClick={() => {
                        showMenuList();
                    }}
                    type="button"
                    className={`p-2 fixed top-14 right-2 text-t-white z-20 rounded-lg transition-all lg:hidden
						${showMenu ? "rotate-180" : ""}`}
                >
                    {showMenu ? <CaretUp size={32}/> : <List size={32}/>}
                </button>

                {(showMenu || width >= 1024) && (
                    <nav
                        className={`lg:${handleTranslate()} 
							w-full h-full fixed top-0 left-0 flex flex-col justify-center items-center  bg-t-blue text-t-white z-10
							lg:flex-row lg:h-16 lg:static lg:inset-0 lg:gap-12 lg:text-lg lg:bg-none lg:translate-y-0 lg:justify-center`}
                    >
                        <Link to="/" className="list-element" onClick={showMenuList}>
                            <span>Home</span>
                        </Link>
                        <Link to="/aboutus" className="list-element" onClick={showMenuList}>
                            <span>A Transformare</span>
                        </Link>
                        <Link to="/howwedo" className="list-element" onClick={showMenuList}>
                            <span>Como fazemos</span>
                        </Link>
                        <Link to="/portfolio" className="list-element" onClick={showMenuList}>
                            <span>Portfólio</span>
                        </Link>
                        <Link to="/contact" className="list-element" onClick={showMenuList}>
                            <span>Contato</span>
                        </Link>
                    </nav>
                )}
            </header>
        </>
    );
}
