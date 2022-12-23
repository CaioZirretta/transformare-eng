interface DividerProps {
	color: string;
}

export function Divider({ color }: DividerProps) {
	return (
		<div className="flex justify-center mx-8 my-12">
			<div className={`w-full border-[1px] border-${color} lg:max-w-[70.75rem] lg:w-[61%]`}></div>
		</div>
	);
}
