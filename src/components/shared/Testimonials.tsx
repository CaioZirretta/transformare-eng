export interface TestimonialProps {
	imageSource: string;
	title: string;
	description: string;
}

export function Testimonial({ imageSource, title, description }: TestimonialProps) {
	return (
		<div className="bg-t-gray py-12 px-8 rounded-3xl  mx-8 text-t-white">
			<div className="flex justify-between w-full gap-8 mb-6 md:mb-4 md:flex-row-reverse">
				<img className="w-[33%] rounded-full md:w-[15%] md:mr-8" src={imageSource} alt="" />
				<div className="w-[66%] flex items-center">
					<h1 className="text-3xl font-bold ">{title}</h1>
				</div>
			</div>
			<div className="">
				<span className="text-lg md:text-sm">{description}</span>
			</div>
		</div>
	);
}
