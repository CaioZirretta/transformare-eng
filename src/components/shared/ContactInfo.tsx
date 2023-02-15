import { InstagramLogo, LinkedinLogo, WhatsappLogo } from "phosphor-react";
// import { useState } from "react";

interface ContactInfoProps {
	className?: string;
}

export function ContactInfo({className} : ContactInfoProps) {
	// const [mediaName, setMediaName] = useState<string>("");

	// function handleMediaName(media?: string) {
	// 	media ? setMediaName(media) : setMediaName("");
	// }
	return (
		<div className={className}>
			<div className="text-t-dark-purple flex flex-col gap-6 items-center lg:items-start">
				<h2 className="text-3xl font-bold lg:mb-6">Nosso contato</h2>
				<div className="flex flex-col items-center lg:items-start lg:leading-7">
					<span className="font-bold">(48) 9 9673-1991 | (48) 9 9839-8078</span>
					<span className="font-bold">transformare.eng@gmail.com</span>
				</div>
			</div>

			<div className="flex flex-col justify-between my-6 h-[100%] w-full gap-8 text-t-dark-purple lg:w-fit">
				<div className="flex w-full gap-4 text-t-black flex-row">
					<div className="flex justify-center w-full lg:w-auto gap-4">
						<a href="https://www.instagram.com/transformare.eng/"
						   target="_blank"
						   className="button-media"
						>
							<InstagramLogo className="icon" size={36}></InstagramLogo>
						</a>
						<a href="https://www.linkedin.com/company/transformare-engenharia/about/"
						   target="_blank"
						   className="button-media"
						>
							<LinkedinLogo className="icon" size={36}></LinkedinLogo>
						</a>
						<a href="https://wa.me/5548996731991"
						   target="_blank"
						   className="button-media"
						>
							<WhatsappLogo className="icon" size={36}></WhatsappLogo>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}
