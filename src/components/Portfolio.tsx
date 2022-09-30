
import AwesomeSlider from "react-awesome-slider";
import "react-awesome-slider/dist/styles.css";
import "react-awesome-slider/dist/custom-animations/scale-out-animation.css";
import { Fade } from "react-awesome-reveal";

export function Portfolio() {
	return (
		<section className="flex flex-col items-center justify-center bg-t-beige py-8 mb-8">
			<div className="text-3xl font-bold w-full flex justify-center mb-8 text-t-black"> Portfólio</div>
			<Fade>
				<AwesomeSlider className="w-80 md:w-[48rem] rounded-3xl overflow-hidden shadow-t-sm-black " animation="scaleOutAnimation" bullets={false}>
					<div data-src="https://i0.wp.com/nerdizmo.uai.com.br/wp-content/uploads/sites/29/2021/08/adventure-time-da-hbo-max.jpg?resize=950%2C543&ssl=1" />
					<div data-src="https://apps.cartoonnetwork.com.br/uploads/galleries/app/app2/5/401/mini/9f7c23c866ef22d1d5004f8651cf145318086381.jpg" />
					<div data-src="https://akns-images.eonline.com/eol_images/Entire_Site/201273/1024.unicorns.advntrtime.mh.080312.jpg?fit=around%7C1024:759&output-quality=90&crop=1024:759;center,top" />
				</AwesomeSlider>
			</Fade>
		</section>
	);
}
