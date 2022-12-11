import { Link } from "react-router-dom";

interface TextContainerProps {
	title: string;
	description: string;
	textColor: string;
	backgroundColor: string;
	buttonAction?: "redirect";
	redirectUrl?: string;
	buttonTitle?: string;
	buttonColor?: "blue" | "transparent";
}

export function TextContainer({ title, description, textColor, backgroundColor, buttonAction, redirectUrl, buttonTitle, buttonColor }: TextContainerProps) {
	const buttonStyle = buttonColor ? getButtonStyle(buttonColor) : getButtonStyle("transparent");

	redirectUrl = buttonAction ? redirectUrl : "/";

	function getButtonStyle(style: string) {
		switch (style) {
			case "blue":
				return "bg-t-blue border-t-blue text-t-white";
			case "transparent":
				return "bg-transparent border-t-white text-t-white";
		}
	}

	return (
		<div className={`flex flex-col w-[100%] px-8 py-16 gap-6 text-${textColor} bg-${backgroundColor} md:w-96 md:px-6`}>
			<h3 className="text-3xl">{title}</h3>
			<span>{description}</span>

			{buttonAction ? (
				<Link to={redirectUrl!}>
					<button className={`border-2 px-4 py-2 w-fit ${buttonStyle} font-bold text-xl mt-4 md:w-full;`}>{buttonTitle}</button>
				</Link>
			) : null}
		</div>
	);
}
