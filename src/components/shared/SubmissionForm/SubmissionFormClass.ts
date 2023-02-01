export type SubmissionFormType = {
    name: string,
    lastName: string,
    email: string,
    phone: string,
    subject: string,
    message: string
}

export class SubmissionFormClass implements SubmissionFormType {
    email: string = "";
    lastName: string = "";
    message: string = "";
    name: string = "";
    phone: string = "";
    subject: string = "";
}
