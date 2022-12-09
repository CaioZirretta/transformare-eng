interface DividerProps {
	color: string;
}

export function Divider({ color }: DividerProps) {
	return (
		<div className="flex justify-center mx-8">
			<div className={`w-full border-2 border-${color}`}></div>
		</div>
	);
}
