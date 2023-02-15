import { Navigation, FreeMode } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Testimonial, TestimonialProps } from "../../shared/Testimonial";
import { MainCarrousel } from "../../../assets/img/CarrousselImages";

import "./PortfolioSection.css";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Testimonials } from "./Testimonials";

export function PortfolioSection() {


    return (
        <section id="portfolio" className="flex flex-col items-center justify-center bg-t-white mb-16">
            <div className="text-4xl font-bold w-full flex justify-center mb-16 text-t-black title"> Portfólio</div>

            <Swiper loop lazy autoplay navigation spaceBetween={10} modules={[FreeMode, Navigation]}
                    className="image-swiper mb-16 text-t-black">
                {MainCarrousel.map((source, index) => {
                    return (
                        <SwiperSlide key={index}>
                            <img src={source} alt={`img${index}`}/>
                        </SwiperSlide>
                    );
                })}
            </Swiper>

            {/*<Swiper loop lazy autoplay navigation spaceBetween={10} modules={[FreeMode, Navigation]}*/}
            {/*        className="testimonial-swiper">*/}
            {/*    {Testimonials.map((item: TestimonialProps, index: number) => {*/}
            {/*        return (*/}
            {/*            <SwiperSlide key={index}>*/}
            {/*                <Testimonial className=" lg:w-[39.5%] lg:h-[70%]" imageSource={item.imageSource}*/}
            {/*                             title={item.title} description={item.description}/>*/}
            {/*            </SwiperSlide>*/}
            {/*        );*/}
            {/*    })}*/}
            {/*</Swiper>*/}
        </section>
    );
}
