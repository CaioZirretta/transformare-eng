import "./Footer.css";

import { SubmissionForm } from "../../shared/SubmissionForm/SubmissionForm";
import { ContactInfo } from "../../shared/ContactInfo";

export function Footer() {
	

	return (
		<footer id="contact" className="bg-t-white pb-8 px-10 w-full flex justify-around overflow-y-hidden flex-col lg:justify-center lg:px-0 ">
			<div className="flex flex-col items-center gap-8 w-full lg:flex-row-reverse lg:items-start lg:w-[60.75%] lg:self-center">
				<div className="lg:w-[50%]">
					<h2 className="text-3xl font-bold text-t-black self-start w-[50%] mb-8 lg:mb-11 lg:w-full">Dúvidas e Orçamentos</h2>
					<SubmissionForm />
				</div>

				<ContactInfo className="lg:w-[50%]" />
			</div>
			<span className="w-full text-center text-t-dark-purple font-bold text-sm lg:my-12">© 2022 Todos os direitos reservados Transformare.</span>
		</footer>
	);
}
