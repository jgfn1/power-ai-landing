import nodemailer from "nodemailer";
import { IContact } from "../models/Contact";

const EMAIL_SERVICE = process.env.EMAIL_SERVICE || "gmail";
const EMAIL_USER = process.env.EMAIL_USER || "";
const EMAIL_PASS = process.env.EMAIL_PASS || "";

const transporter = nodemailer.createTransport({
  service: EMAIL_SERVICE,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

export const sendContactNotification = async (
  contact: IContact
): Promise<boolean> => {
  try {
    const mailOptions = {
      from: EMAIL_USER,
      to: "admin@yourcompany.com", // Replace with your admin email
      subject: "Nova solicitação de contato recebida",
      html: `
        <h1>Nova solicitação de contato</h1>
        <p><strong>Nome:</strong> ${contact.name}</p>
        <p><strong>Empresa:</strong> ${contact.company}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        <p><strong>Telefone:</strong> ${contact.phone || "Não informado"}</p>
        <p><strong>Interesse:</strong> ${contact.interest}</p>
        <p><strong>Mensagem:</strong> ${contact.message}</p>
        <p><strong>Data:</strong> ${new Date(contact.createdAt).toLocaleString(
          "pt-BR"
        )}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (_error) {
    return false;
  }
};

export const sendContactConfirmation = async (
  contact: IContact
): Promise<boolean> => {
  try {
    const mailOptions = {
      from: EMAIL_USER,
      to: contact.email,
      subject: "Recebemos sua solicitação - Power AI",
      html: `
        <h1>Olá, ${contact.name}!</h1>
        <p>Recebemos sua solicitação de contato e agradecemos seu interesse em nossas soluções de IA.</p>
        <p>Nossa equipe analisará seu pedido e entrará em contato em breve.</p>
        <p>Atenciosamente,</p>
        <p><strong>Equipe Power AI</strong></p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (_error) {
    return false;
  }
};
