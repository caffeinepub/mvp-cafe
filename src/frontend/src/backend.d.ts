import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactForm {
    name: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    deleteContactForm(id: bigint): Promise<void>;
    getAllContactForms(): Promise<Array<ContactForm>>;
    getContactForm(id: bigint): Promise<ContactForm>;
    saveContactForm(name: string, phone: string, message: string): Promise<bigint>;
    updateContactForm(id: bigint, contactForm: ContactForm): Promise<void>;
}
