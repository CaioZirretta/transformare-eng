import { FormEvent, useRef, useState } from "react";
import { api } from "../../../libs/api";
import { WarningCircle } from "phosphor-react";
import { SubmissionFormClass, SubmissionFormType } from "./SubmissionFormClass";
import { phoneMask } from "../../../utils/PhoneMask";
import "./SubmissionForm.css";

interface SubmissionFormProps {
    className?: string;
    big?: boolean;
}

export function SubmissionForm({ className, big }: SubmissionFormProps) {
    const [formSent, setFormSent] = useState<boolean>(false);
    const [formSentError, setFormSentError] = useState<boolean>(false);
    const formRef = useRef<HTMLFormElement>(null);
    const formButtonRef = useRef<HTMLButtonElement>(null);

    const inputSize = big ? "input-big" : "input";
    const textAreaSize = big ? "textArea-big" : "textArea";

    function buildBody(): SubmissionFormType {
        let formFieldsObject: SubmissionFormType = new SubmissionFormClass();

        // Ou apenas
        // formFieldsObject.name = (formRef.current!["0"] as HTMLInputElement).value;
        // formFieldsObject.lastName = (formRef.current!["1"] as HTMLInputElement).value;
        // formFieldsObject.email = (formRef.current!["2"] as HTMLInputElement).value;
        // formFieldsObject.phone = (formRef.current!["3"] as HTMLInputElement).value;
        // formFieldsObject.subject = (formRef.current!["4"] as HTMLInputElement).value;
        // formFieldsObject.message = (formRef.current!["5"] as HTMLTextAreaElement).value;

        for (let child of formRef.current!) {
            const { name, value } = child as HTMLInputElement | HTMLTextAreaElement;
            if (name in formFieldsObject) formFieldsObject = { ...formFieldsObject, [name]: value };
        }

        return formFieldsObject;
    }

    async function handleForm(event: FormEvent) {
        const reqBody: SubmissionFormType = buildBody();

        event.preventDefault();

        setFormSent(false);
        setFormSentError(false);
        formButtonRef.current!.setAttribute("disabled", "true");

        try {
            await api.post("/", reqBody).then(data => {
                formRef.current!.reset();

                setFormSent(true);
                setFormSentError(false);
            });
        } catch (err) {
            setFormSentError(true);
        }

        formButtonRef.current!.removeAttribute("disabled");
    }

    function handlePhone(event: FormEvent) {
        let input: any = event.target;
        input.value = phoneMask(input.value);
    }

    return (
        <form name="submission-form" ref={formRef} onSubmit={handleForm}
              className={`${className} flex flex-col text-t-black`}
              data-netlify="true"
        >
            <div className="flex flex-col lg:flex-row lg:w-full">
                <input name="name"
                       required
                       className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="Nome"
                       type="text"
                />
                <input name="lastName"
                       required
                       className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="Sobrenome"
                       type="text"
                />
            </div>

            <div className="flex flex-col lg:flex-row lg:w-full">
                <input name="email"
                       required
                       className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="E-mail"
                       type="email"
                />
                <input name="phone"
                       required
                       className={`${inputSize} -mt-1 lg:w-[50%]`}
                       placeholder="Telefone"
                       type="text"
                       maxLength={15}
                       onChange={handlePhone}
                />
            </div>

            <input name="subject"
                   required
                   className={`${inputSize} -mt-1`}
                   placeholder="Assunto"
                   type="text"
            />

            <textarea
                className={`${textAreaSize} overflow-x-hidden resize-none -mt-1 lg:mb-4`}
                name="message"
                cols={20}
                rows={10}
                placeholder="Escreva sua mensagem aqui..."
                spellCheck
                maxLength={4000}
                required
            ></textarea>

            {formSentError && (<div
                className="flex flex-col text-center font-bold items-center gap-2 mt-4 lg:mb-6 justify-center text-red-500 lg:flex-row">
                <WarningCircle size={32}/>
                <> Houve um erro ao enviar o formulário, tente novamente.</>

            </div>)}

            <button
                ref={formButtonRef}
                className="bg-t-blue px-6 py-2 my-8 self-center border-2 text-t-white text-3xl border-t-blue font-bold lg:self-end lg:my-0"
                type="submit"
            >
                Enviar
            </button>

            {formSent &&
                <div className="text-center font-bold lg:mt-16 lg:mb-4 lg:font-bold ">Obrigado pelo contato!</div>}
        </form>
    );
}
