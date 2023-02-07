export interface TestimonialProps {
	imageSource: string;
	title: string;
	description: string;
	className?: string;
}

export function Testimonial({ imageSource, title, description, className }: TestimonialProps) {
	return (
		<div className={`bg-t-gray py-12 px-8 rounded-3xl mx-8 text-t-white ${className}`}>
			<div className="flex justify-between w-full gap-8 mb-6 lg:flex-row-reverse lg:justify-between lg:pl-6 lg:pr-20 ">
				<img className="w-[33%] rounded-full lg:w-[15%] lg:h-fit" src={imageSource} alt="" />
				<div className="w-[66%] flex items-center lg:items-center">
					<h1 className="text-2xl lg:text-3xl font-bold">{title}</h1>
				</div>
			</div>
			<div className="lg:pl-6">
				<span className="lg:pr-12 overflow-y-hidden">{description}</span>
			</div>
		</div>
	);
}
