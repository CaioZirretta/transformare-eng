import { Link } from "react-router-dom";

interface TextContainerProps {
	title?: string;
	description: string;
	descriptionTextSize?: string;
	style: "blue" | "purple" | "black" | "beige" | "transparent";
	buttonAction?: "redirect";
	redirectUrl?: string;
	buttonTitle?: string;
	buttonColor?: "blue" | "purple" | "transparent";
}

export function TextContainer({ title, description, descriptionTextSize, style, buttonAction, redirectUrl, buttonTitle, buttonColor }: TextContainerProps) {
	const buttonStyle = buttonColor ? getButtonStyle(buttonColor) : getButtonStyle("transparent");

	redirectUrl = buttonAction ? redirectUrl : "/";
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
		<div className={`flex flex-col w-full px-12 py-16 gap-6 ${getStyle(style)} md:w-96 md:px-6`}>
			{title ? (
				<>
					<h3 className="text-3xl">{title}</h3>
					<span className="flex w-full">{description}</span>
				</>
			) : (
				<>
					<div className={`w-full break-words text-center text-${descriptionTextSize}`}>{description}</div>
				</>
			)}

			{buttonAction ? (
				<Link to={redirectUrl!}>
					<button className={`border-2 px-6 py-2 w-fit ${buttonStyle} font-bold text-xl mt-4 md:w-full;`}>{buttonTitle}</button>
				</Link>
			) : null}
		</div>
	);
}
