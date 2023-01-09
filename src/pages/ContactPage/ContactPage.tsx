import { ContactInfo } from "../../components/shared/ContactInfo";
import { Divider } from "../../components/shared/Divider";
import { SubmissionForm } from "../../components/shared/SubmissionForm/SubmissionForm";

export function ContactPage() {
	return (
		<section className="flex flex-col items-center">
			<h1 className="my-16 title">Contato</h1>

			<span className="text-xl text-center text-t-dark-purple mb-16 lg:mb-0 w-[85%] lg:w-[60%] lg:text-start lg:pr-[25%] 2xl:text-4xl">
				Olá, <strong>nós da Transformare queremos transformar sua história</strong>. Você pode responder nosso formulário ou mandar uma mensagem para{" "}
				<strong>transformare.eng@gmail.com</strong>
			</span>

			<SubmissionForm className="w-[85%] lg:w-[60%] lg:mt-20 lg:mb-16 lg:text-2xl" big />

			<Divider className="mx-[7.5%]" color="t-blue" />

			<ContactInfo className="lg:w-[61%] lg:flex lg:justify-between lg:mb-32" />
		</section>
	);
}
