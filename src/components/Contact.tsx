import "../styles/Contact.css";

import { InstagramLogo, LinkedinLogo, WhatsappLogo } from "phosphor-react";
import { FormEvent, useState } from "react";
import { Fade } from "react-awesome-reveal";

export function Contact() {
	const [mediaName, setMediaName] = useState<string>("");

	const [formMail, setFormMail] = useState<string>("321");
	const [formPhone, setFormPhone] = useState<string>("123");

	function handleMediaName(media?: string) {
		media ? setMediaName(media) : setMediaName("");
	}

	function handleForm(event: FormEvent) {}

	return (
		<footer className="bg-t-beige py-8 px-8 flex justify-around overflow-y-hidden">
			<div className="flex flex-col md:flex-row items-center gap-8 md:w-[66%]">
				<Fade className="w-[50%] h-[100%]">
					<form action="submit" className="h-[100%] bg-t-gray rounded w-full overflow-hidden p-4 flex flex-col gap-2 text-t-white shadow-t-sm-gray">
						<h2 className="text-xl font-bold text-t-black mb-4">Dúvidas e Orçamentos</h2>
						<input className="input" placeholder="Nome" />
						<div className="flex flex-col md:flex-row gap-2 md:w-full">
							<input id="form-mail" className="input md:w-[50%]" placeholder="E-mail" />
							<input id="form-phone" className="input md:w-[50%]" placeholder="Telefone" />
							{/* <input id="form-mail" className="input md:w-[50%]" placeholder="E-mail" value={formMail} />
							<input id="form-phone" className="input md:w-[50%]" placeholder="Telefone" value={formPhone} /> */}
						</div>
						<textarea
							className="bg-t-black rounded p-2 overflow-x-hidden resize-none text-t-beige"
							name=""
							id=""
							cols={30}
							rows={10}
							placeholder="Deixe sua mensagem aqui"
							spellCheck
							maxLength={4000}
						></textarea>
						<button className="bg-t-black rounded w-[33%] px-8 py-1 self-end border-solid border-2 border-t-black hover:bg-t-beige hover:text-t-black transition-all" type="submit">
							Enviar
						</button>
					</form>
				</Fade>
				<Fade className="w-[50%] h-[100%]">
					<div className="flex flex-col justify-between bg-t-gray h-[100%] rounded p-4 w-full gap-8 text-t-black shadow-t-sm-gray">
						<h2 className="text-2xl font-bold">Contato</h2>
						<p>
							Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus aliquid inventore similique commodi mollitia delectus ab dignissimos, libero, nulla vel aperiam
							aspernatur magnam dicta accusamus exercitationem ducimus. Sed, maxime illum corrupti ullam qui quasi officia fuga sapiente cum voluptates, ipsa, repellat aspernatur
							doloremque eius? Quos ullam esse velit vel, et commodi nemo architecto rerum enim voluptas saepe minima at in laboriosam inventore eum labore! Non possimus ipsum sapiente
							doloremque provident, dolorum sed accusamus, tempore illo, nam rem suscipit laboriosam quas.
						</p>
						<div className="flex gap-4 text-t-black flex-row">
							<div className="flex w-full md:w-auto justify-between gap-2">
								<button
									className="button-media"
									onMouseEnter={() => {
										handleMediaName("Instagram");
									}}
									onMouseLeave={() => {
										handleMediaName();
									}}
								>
									<InstagramLogo className="icon" size={48}></InstagramLogo>
								</button>
								<button
									className="button-media"
									onMouseEnter={() => {
										handleMediaName("LinkedIn");
									}}
									onMouseLeave={() => {
										handleMediaName();
									}}
								>
									<LinkedinLogo className="icon" size={48}></LinkedinLogo>
								</button>
								<button
									className="button-media"
									onMouseEnter={() => {
										handleMediaName("WhatsApp");
									}}
									onMouseLeave={() => {
										handleMediaName();
									}}
								>
									<WhatsappLogo className="icon" size={48}></WhatsappLogo>
								</button>
							</div>
							<div className="hidden md:flex self-center text-xl font-bold">
								<h2>{mediaName}</h2>
							</div>
						</div>
					</div>
				</Fade>
			</div>
		</footer>
	);
}
