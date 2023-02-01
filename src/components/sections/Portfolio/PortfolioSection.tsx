import { Navigation, FreeMode } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Testimonial, TestimonialProps } from "../../shared/Testimonial";
import { FernandaLevi } from "../../../assets/img/CarrousselImages";

import "./PortfolioSection.css";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export function PortfolioSection() {
	const testimonials: TestimonialProps[] = [
		{
			imageSource: "https://swiperjs.com/demos/images/nature-1.jpg",
			title: "Teste 1",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate v elit esse cillum dolore eu fugiat nulla pariatur.",
		},
		{
			imageSource: "https://swiperjs.com/demos/images/nature-2.jpg",
			title: "Teste 2",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate v elit esse cillum dolore eu fugiat nulla pariatur.",
		},
		{
			imageSource: "https://swiperjs.com/demos/images/nature-3.jpg",
			title: "Teste 3",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate v elit esse cillum dolore eu fugiat nulla pariatur.",
		},
	];

	return (
		<section id="portfolio" className="flex flex-col items-center justify-center bg-t-white mb-16">
			<div className="text-4xl font-bold w-full flex justify-center mb-16 text-t-black title"> Portfólio</div>

			<Swiper loop lazy autoplay navigation spaceBetween={10} modules={[FreeMode, Navigation]} className="image-swiper mb-16 text-t-black">
				{FernandaLevi.map((source, index) => {
					return (
						<SwiperSlide key={index}>
							<img src={source} alt={`img${index}`} />
						</SwiperSlide>
					);
				})}
			</Swiper>

			<Swiper loop lazy autoplay navigation spaceBetween={10} modules={[FreeMode, Navigation]} className="testimonial-swiper">
				{testimonials.map((item, index) => {
					return (
						<SwiperSlide key={index}>
							<Testimonial className=" lg:w-[39.5%] lg:h-[70%]" imageSource={item.imageSource} title={item.title} description={item.description} />
						</SwiperSlide>
					);
				})}
			</Swiper>
		</section>
	);
}
