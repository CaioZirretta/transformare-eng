interface TextContainerProps {
	title: string;
	description: string;
	background: string;
	buttonAction?: () => void;
	buttonTitle?: string;
	buttonStyle?: "transparent" | "blue";
}

export function TextContainer({ title, description, background, buttonAction, buttonTitle, buttonStyle }: TextContainerProps) {
	const textColor = background !== "t-white" ? "t-white" : "t-black";
	const buttonColors = buttonStyle ? getButtonStyle(buttonStyle) : getButtonStyle("transparent");

	function getButtonStyle(style: string) {
		switch (style) {
			case "blue":
				return "bg-t-blue border-t-blue text-t-white";
			case "transparent":
				return "border-t-white text-t-white";
		}
	}

	return (
		<div className={`flex flex-col w-[100%] px-8 py-16 gap-6 text-${textColor} bg-${background} md:w-96 md:px-6`}>
			<h3 className="text-3xl">{title}</h3>
			<span>{description}</span>
			{buttonAction ? (
				<button onClick={buttonAction} className={`border-2 px-4 py-2 w-fit ${buttonColors} font-bold text-xl md:w-full;`}>
					{buttonTitle}
				</button>
			) : null}
		</div>
	);
}
