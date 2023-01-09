interface DividerProps {
	color: string;
	className?: string;
}

export function Divider({ color, className }: DividerProps) {
	return (
		<div className="flex justify-center my-12 w-full">
			<div className={`w-full border-b-4 border-${color} ${className} lg:w-[60.75%]`}></div>
		</div>
	);
}
