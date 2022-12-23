import "./Footer.css";

import { InstagramLogo, LinkedinLogo, WhatsappLogo } from "phosphor-react";
import { FormEvent, useState } from "react";

export function Footer() {
	const [mediaName, setMediaName] = useState<string>("");

	const [formMail, setFormMail] = useState<string>("321");
	const [formPhone, setFormPhone] = useState<string>("123");

	function handleMediaName(media?: string) {
		media ? setMediaName(media) : setMediaName("");
	}

	function handleForm(event: FormEvent) {}

	return (
		<footer id="contact" className="bg-t-white pb-8 px-10 w-full flex justify-around overflow-y-hidden flex-col lg:justify-center ">
			<div className="flex flex-col items-center gap-8 w-full lg:flex-row-reverse lg:items-start lg:w-[62%] lg:self-center">
				<div className="lg:w-[50%]">
					<h2 className="text-3xl font-bold text-t-black self-start w-[50%] mb-8 lg:mb-11 lg:w-full">
						Dúvidas e Orçamentos
					</h2>
					<form action="submit" className="h-full w-full flex flex-col text-t-black">
						<input className="input" placeholder="Nome" />
						<input className="input -mt-1" placeholder="Sobrenome" />
						<div className="flex flex-col lg:flex-row lg:w-full">
							<input id="form-mail" className="input -mt-1 lg:w-[50%]" placeholder="E-mail" />
							<input id="form-phone" className="input -mt-1 lg:w-[50%]" placeholder="Telefone" />
						</div>
						<textarea
							className="input overflow-x-hidden resize-none -mt-1 h-36"
							name=""
							id=""
							cols={20}
							rows={10}
							placeholder="Escreva sua mensagem aqui..."
							spellCheck
							maxLength={4000}
						></textarea>
						<button
							className="bg-t-blue px-6 py-2 my-8 self-center border-solid border-2 text-t-white text-3xl border-t-blue hover:bg-t-beige hover:text-t-black transition-all lg:self-end lg:my-0"
							type="submit"
						>
							<strong>Enviar</strong>
						</button>
					</form>
				</div>

				<div className="lg:w-[50%]">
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
								<button
									className="button-media"
									onMouseEnter={() => {
										handleMediaName("Instagram");
									}}
									onMouseLeave={() => {
										handleMediaName();
									}}
								>
									<InstagramLogo className="icon" size={36}></InstagramLogo>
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
									<LinkedinLogo className="icon" size={36}></LinkedinLogo>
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
									<WhatsappLogo className="icon" size={36}></WhatsappLogo>
								</button>
							</div>
							<div className="hidden lg:flex self-center text-xl font-bold ">
								<h2>{mediaName}</h2>
							</div>
						</div>
					</div>
				</div>
			</div>
			<span className="w-full text-center text-t-dark-purple font-bold text-sm lg:my-12">© 2022 Todos os direitos reservados Transformare.</span>
		</footer>
	);
}
