import "../styles/Contact.css";

import { InstagramLogo, LinkedinLogo, WhatsappLogo } from "phosphor-react";

export function Contact() {
	return (
		<footer className="bg-t-beige py-8 px-8">
			<div className="flex flex-col md:flex-row items-center justify-evenly gap-8">
				<form action="submit" className="bg-t-gray rounded w-full overflow-hidden p-4 flex flex-col gap-2 text-t-white md:w-[50%] shadow-t-sm-gray">
					<h2 className="text-xl font-bold text-t-black mb-4">Dúvidas e Orçamentos</h2>
					<input placeholder="Nome" />
					<div className="flex flex-col md:flex-row gap-2 md:w-full">
						<input className="md:w-[50%]" placeholder="E-mail" />
						<input className="md:w-[50%]" placeholder="Telefone" />
					</div>
					<textarea className="bg-t-black rounded p-2 overflow-x-hidden" name="" id="" cols={30} rows={10}></textarea>
					<button className="bg-t-black rounded w-[33%] px-8 py-1 self-end border-solid border-2 border-t-black hover:bg-t-white hover:text-t-black transition-all" type="submit">
						Enviar
					</button>
				</form>

				<div className="flex flex-col justify-between bg-t-gray rounded p-4 w-full gap-8 md:w-[50%] text-t-black shadow-t-sm-gray">
					<h2 className="text-2xl font-bold">Contato</h2>
					<p>
						Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus aliquid inventore similique commodi mollitia delectus ab dignissimos, libero, nulla vel aperiam aspernatur
						magnam dicta accusamus exercitationem ducimus. Sed, maxime illum corrupti ullam qui quasi officia fuga sapiente cum voluptates, ipsa, repellat aspernatur doloremque eius? Quos
						ullam esse velit vel, et commodi nemo architecto rerum enim voluptas saepe minima at in laboriosam inventore eum labore! Non possimus ipsum sapiente doloremque provident,
						dolorum sed accusamus, tempore illo, nam rem suscipit laboriosam quas.
					</p>
					<div className="flex gap-4 text-t-gray">
						<button className="button-media">
							<InstagramLogo className="icon" size={48}></InstagramLogo>
						</button>
						<button className="button-media">
							<LinkedinLogo className="icon" size={48}></LinkedinLogo>
						</button>
						<button className="button-media">
							<WhatsappLogo className="icon" size={48}></WhatsappLogo>
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
