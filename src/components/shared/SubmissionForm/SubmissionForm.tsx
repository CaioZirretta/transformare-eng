import { FormEvent, useState} from "react";
import "./SubmissionForm.css";
import {api} from "../../../libs/api";

interface SubmissionFormProps {
	className?: string;
	big?: boolean;
}

export function SubmissionForm({ className, big }: SubmissionFormProps) {
	const [formSent, setFormSent] = useState<boolean>(false);

	const inputSize = big ? "input-big" : "input";
	const textAreaSize = big ? "textArea-big" : "textArea";

	function handleForm(event: FormEvent) {
		event.preventDefault();

		try {
			api;
		} catch (err) {

		}

		setFormSent(!formSent);
	}

	return (
		<form action="submit" className={`${className} flex flex-col text-t-black`}>
			<div className="flex flex-col lg:flex-row lg:w-full">
				<input className={`${inputSize} -mt-1 lg:w-[50%]`} placeholder="Nome" />
				<input className={`${inputSize} -mt-1 lg:w-[50%]`} placeholder="Sobrenome" />
			</div>

			<div className="flex flex-col lg:flex-row lg:w-full">
				<input className={`${inputSize} -mt-1 lg:w-[50%]`} placeholder="E-mail" />
				<input className={`${inputSize} -mt-1 lg:w-[50%]`} placeholder="Telefone" />
			</div>

			<input className={`${inputSize} -mt-1`} placeholder="Assunto" />

			<textarea
				className={`${textAreaSize} overflow-x-hidden resize-none -mt-1 lg:mb-4`}
				name=""
				id=""
				cols={20}
				rows={10}
				placeholder="Escreva sua mensagem aqui..."
				spellCheck
				maxLength={4000}
			></textarea>

			<button className="bg-t-blue px-6 py-2 my-8 self-center border-2 text-t-white text-3xl border-t-blue lg:self-end lg:my-0" type="submit">
				<strong>Enviar</strong>
			</button>
			{formSent ? <></> : <div className="text-center mt-16 lg:font-bold ">Obrigado pelo contato!</div>}
		</form>
	);
}
