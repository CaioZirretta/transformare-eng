import { Navigation, FreeMode } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import "./Project.css";

interface ProjectProps {
	title: string;
	images: string[];
}

export function Project({ title, images }: ProjectProps) {
	return (
		<>
			<h1 className="text-2xl mb-6">
				<strong> {title}</strong>
			</h1>
			<Swiper loop lazy autoplay navigation spaceBetween={10} modules={[FreeMode, Navigation]} className="project-swiper mb-16 text-t-black">
				{images.map((source, index) => {
					return (
						<SwiperSlide key={index}>
							<img src={source} alt={`img${index}`} />
						</SwiperSlide>
					);
				})}
			</Swiper>
		</>
	);
}
