interface CategoryTopicProps {
	number: string;
	title: string;
	description: string;
}

export function CategoryTopic({ number, title, description }: CategoryTopicProps) {
	return (
		<div className="border-l-4 border-t-dark-purple pl-8 text-t-dark-purple flex flex-col">
			<div className="relative -left-9 top-11 w-0 h-0 border-l-t-dark-purple border-l-[1rem]   border-t-[1rem] border-t-transparent  border-b-[1rem] border-b-transparent"></div>
			<div className=" flex w-full gap-4 font-bold">
				<div className="h-auto m-1 border-[3px] px-2 border-t-dark-purple rounded-3xl flex items-center">
					<h1 className="text-center w-12 text-2xl">{number}</h1>
				</div>
				<div className="text-xl lg:flex lg:items-center xl:text-3xl">{title}</div>
			</div>
			<div className="py-6">{description}</div>
		</div>
	);
}
