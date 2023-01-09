import "./Footer.css";

import { ContactInfo } from "../../shared/ContactInfo";
import { SubmissionForm } from "../../shared/SubmissionForm/SubmissionForm";

interface FooterProps {
	className?: string;
}

export function Footer({className}: FooterProps) {
	return (
		<footer id="contact" className={`bg-t-white pb-8 w-full flex flex-col justify-around overflow-y-hidden lg:justify-center ${className}`}>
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
