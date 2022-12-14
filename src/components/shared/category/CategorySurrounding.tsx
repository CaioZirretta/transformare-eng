import "./Category.css";

// ? mudar esse nome bosta
interface CategorySurroundingProps {
	start?: boolean;
	end?: boolean;
}

export function CategorySurrounding({ start, end }: CategorySurroundingProps) {
	if (start && end) end = !end;

	return (
		<>
			<div className="border-l-4 border-t-dark-purple h-24">
				{start ? <div className="relative w-6 h-6 bg-t-dark-purple rounded-full -top-2 right-[13px]"></div> : null}
				{end ? <div className="relative w-6 h-6 bg-t-dark-purple rounded-full top-20 right-[13px]"></div> : null}
			</div>
		</>
	);
}
