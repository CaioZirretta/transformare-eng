import { useState } from "react";
import { FreeMode, Navigation, Thumbs } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperClass from "swiper";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import "./Project.css";

interface ProjectProps {
	title: string;
	images: string[];
	className?: string;
}

export function Project({ title, images, className }: ProjectProps) {
	// const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

	return (
		<div className={`lg:flex lg:justify-center lg:my-16 ${className}`}>
			<div className="lg:w-[62%]">
				<h1 className="text-2xl mb-6">
					<strong> {title}</strong>
				</h1>
				<Swiper
					loop
					lazy
					autoplay
					navigation
					spaceBetween={50}
					// thumbs={{ swiper: thumbsSwiper }}
					modules={[FreeMode, Navigation, Thumbs]}
					className="project-swiper text-t-black"
				>
					{images.map((source, index) => {
						return (
							<SwiperSlide key={index}>
								<img src={source} alt={`img${index}`} />
							</SwiperSlide>
						);
					})}
				</Swiper>

				{/* <Swiper
					onSwiper={setThumbsSwiper}
					loop
					spaceBetween={10}
					slidesPerView={4}
					freeMode
					watchSlidesProgress
					modules={[FreeMode, Navigation, Thumbs]}
					className="project-thumb-swiper"
				>
					{images.map((source, index) => {
						return (
							<SwiperSlide key={index}>
								<img src={source} alt={`img${index}`} />
							</SwiperSlide>
						);
					})}
				</Swiper> */}
			</div>
		</div>
	);
}
