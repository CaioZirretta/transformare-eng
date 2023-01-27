import { FormEvent, SyntheticEvent, useState } from "react";
import "./SubmissionForm.css";
import { api } from "../../../libs/api";

interface SubmissionFormProps {
    className?: string;
    big?: boolean;
}

type SubmissionFormType = {
    name?: string,
    lastName?: string,
    email?: string,
    phone?: string,
    subject?: string,
    message?: string
}

export function SubmissionForm({ className, big }: SubmissionFormProps) {
    const [formSent, setFormSent] = useState<boolean>(false);
    const [formValues, setFormValues] = useState<SubmissionFormType>({});

    const inputSize = big ? "input-big" : "input";
    const textAreaSize = big ? "textArea-big" : "textArea";

    async function handleForm(event: FormEvent) {
        event.preventDefault();

        try {
            await api.post("/", formValues).then(data => {
                const form: HTMLFormElement = document.getElementsByName("submissionForm")[0] as HTMLFormElement;
                form.reset();

                setFormSent(!formSent);
                setFormValues({});
                window.scrollTo(0, 0);
            });
        } catch (err) {
            return window.alert("error");
        }
    }

    function handleInputChange(event: FormEvent) {
        const { name, value } = event.target as any;
        setFormValues({ ...formValues, [name]: value });
    }

    return (
        <form name="submissionForm" onSubmit={handleForm} className={`${className} flex flex-col text-t-black`}>
            <div className="flex flex-col lg:flex-row lg:w-full">
                <input name="name" required onChange={handleInputChange} className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="Nome" type="text"/>
                <input name="lastName" required onChange={handleInputChange} className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="Sobrenome" type="text"/>
            </div>

            <div className="flex flex-col lg:flex-row lg:w-full">
                <input name="email" required onChange={handleInputChange} className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="E-mail" type="email"/>
                <input name="phone" required onChange={handleInputChange} className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="Telefone" type="text"/>
            </div>

            <input name="subject" required className={`${inputSize} -mt-1`} placeholder="Assunto" type="text"/>

            <textarea
                className={`${textAreaSize} overflow-x-hidden resize-none -mt-1 lg:mb-4`}
                name="message"
                cols={20}
                rows={10}
                placeholder="Escreva sua mensagem aqui..."
                spellCheck
                maxLength={4000}
                required
                onChange={handleInputChange}
            ></textarea>

            <button
                className="bg-t-blue px-6 py-2 my-8 self-center border-2 text-t-white text-3xl border-t-blue lg:self-end lg:my-0"
                type="submit">
                <strong>Enviar</strong>
            </button>

            {!formSent && <div className="text-center mt-16 lg:font-bold ">Obrigado pelo contato!</div>}
        </form>
    );
}
