import { ContactSection } from "../components/sections/Contact/ContactSection";

export function Contact() {
	return (
		<section className="flex flex-col items-center">
			<h1 className="text-4xl p-8 mt-8 font-bold text-t-dark-purple">Contato</h1>
			<span className="text-2xl p-8 text-center text-t-dark-purple mb-8">Olá, <strong>nós da Transformare queremos transformar sua história</strong>. Você pode responder nosso formulário ou mandar uma mensagem para <strong>transformare.eng@gmail.com</strong></span>
			<ContactSection />
		</section>
	);
}
