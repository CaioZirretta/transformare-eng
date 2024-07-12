import { WhatsappLogo } from "phosphor-react";

export function WhatsAppButton() {
	return (
		<a
            href="https://wa.me/5548996731991"
            className="home-button rounded-full p-2 fixed bottom-6 right-6 text-t-white bg-t-blue z-50 opacity-1 transition-opacity"
        >
			<WhatsappLogo size={36}></WhatsappLogo>
		</a>
	);
}
