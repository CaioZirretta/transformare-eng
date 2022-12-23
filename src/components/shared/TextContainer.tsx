import { Link } from "react-router-dom";

interface TextContainerProps {
	title?: string;
	description: string;
	descriptionTextSize?: string;
	style: "blue" | "purple" | "black" | "beige" | "transparent";
	className?: string;
	button?: boolean;
	buttonTitle?: string;
	buttonColor?: "blue" | "purple" | "transparent";
	redirectUrl?: string;
	hFull?: boolean;
}

export function TextContainer({ title, description, descriptionTextSize, style, className, button, redirectUrl, buttonTitle, buttonColor, hFull }: TextContainerProps) {
	const buttonStyle = buttonColor ? getButtonStyle(buttonColor) : getButtonStyle("transparent");

	redirectUrl = button ? redirectUrl : "/";
	descriptionTextSize = descriptionTextSize ? descriptionTextSize : "md";

	function getStyle(style: string) {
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
			default:
				return "";
		}
	}

	function getButtonStyle(style: string): string {
		switch (style) {
			case "blue":
				return "bg-t-blue border-t-blue text-t-white";
			case "purple":
				return "";
			case "transparent":
				return "bg-transparent border-t-white text-t-white";
			default:
				return "";
		}
	}

	return (
		<div className={`flex flex-col px-10 py-16 gap-6 ${getStyle(style)} ${hFull ? "lg:h-full" : ""} lg:py-12 lg:justify-evenly ${className}`}>
			{title ? (
				<>
					<h3 className="text-3xl">{title}</h3>
					<span className="flex w-full">{description}</span>
				</>
			) : (
				<>
					<div className={`w-full break-words text-center lg:text-start text-${descriptionTextSize}`}>{description}</div>
				</>
			)}

			{button ? (
				<Link to={redirectUrl!}>
					<button className={`border-2 px-6 py-2 w-fit ${buttonStyle} font-bold mt-4 lg:w-full;`}>{buttonTitle}</button>
				</Link>
			) : null}
		</div>
	);
}
