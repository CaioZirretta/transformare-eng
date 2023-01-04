import { ContactInfo } from "../../components/shared/ContactInfo";
import { Divider } from "../../components/shared/Divider";
import { SubmissionForm } from "../../components/shared/SubmissionForm/SubmissionForm";

export function ContactPage() {
	return (
		<section className="flex flex-col items-center">
			<h1 className="p-8 mt-8 title">Contato</h1>
			<span className="text-2xl 2xl:text-4xl p-8 text-center text-t-dark-purple lg:w-[62%] lg:text-start lg:pr-[25%]">
				Olá, <strong>nós da Transformare queremos transformar sua história</strong>. Você pode responder nosso formulário ou mandar uma mensagem para{" "}
				<strong>transformare.eng@gmail.com</strong>
			</span>

			<SubmissionForm className="w-[85%] lg:w-[60%] lg:my-20 lg:text-2xl" big />

			<Divider className="mx-[7.5%]" color="t-blue" />
			
			<ContactInfo className="lg:w-[61%] lg:flex lg:justify-between lg:mb-32" />
		</section>
	);
}
