import { Link } from "react-router-dom";
import "./TextContainer.css";

interface TextContainerProps {
    title?: string;
    description: string;
    descriptionTextSize?: string;
    smallDescription?: boolean;  // Used to shrink text when there's no title
    style: "blue" | "purple" | "black" | "beige" | "transparent";
    className?: string;
    button?: boolean;
    buttonTitle?: string;
    buttonColor?: "blue" | "purple" | "transparent";
    redirectUrl?: string;
}

export function TextContainer({
                                  title,
                                  description,
                                  descriptionTextSize = "md",
                                  smallDescription = false,
                                  style,
                                  className,
                                  button,
                                  redirectUrl,
                                  buttonTitle,
                                  buttonColor
                              }: TextContainerProps) {
    const buttonStyle = buttonColor ? getButtonStyle(buttonColor) : getButtonStyle("transparent");

    redirectUrl = button ? redirectUrl : "/";

    function getStyle(style: string): string {
        switch (style) {
            case "blue":
                return "bg-t-blue text-t-white";
            case "purple":
                return "bg-t-dark-purple text-t-white";
            case "transparent":
                return "bg-transparent text-t-black";
            case "black":
                return "bg-t-black text-t-white";
            case "beige":
                return "bg-t-beige text-t-black";
        }
        return "";
    }

    function getButtonStyle(style: string): string {
        switch (style) {
            case "blue":
                return "bg-t-blue border-t-blue text-t-white";
            case "purple":
                return "";
            case "transparent":
                return "bg-transparent border-t-white text-t-white";
        }
        return "";
    }

    function getDescriptionSizeWithoutTitle(smallSize: boolean): string {
        return smallSize ? "2xl:text-2xl" : "text-3xl 2xl:text-5xl";
    }

    return (
        <div
            className={`flex flex-col w-full h-full px-[13%] py-16 gap-6 ${getStyle(style)} justify-center  lg:py-12 lg:justify-evenly ${className}`}>
            {title ? (
                <>
                    <h3 className="scaling-text font-bold text-start">{title}</h3>
                    <span className="scaling-text-mini flex w-full text-start">{description}</span>
                </>
            ) : (
                <div className={`
					h-fit 
					w-full 
					text-center 
					lg:text-start 
					xl:pl-[13%]
					xl:pr-0
					${getDescriptionSizeWithoutTitle(smallDescription)}`
                }>{description}</div>
            )}

            {button ? (
                <Link to={redirectUrl!} className="flex">
                    <button
                        className={`border-2 text-lg px-6 py-2 w-fit ${buttonStyle} font-bold mt-4 lg:w-full;`}>{buttonTitle}</button>
                </Link>
            ) : null}
        </div>
    );
}
