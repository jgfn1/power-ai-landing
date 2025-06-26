import { Request, Response } from "express";
import Contact from "../models/Contact";
import Activity from "../models/Activity";
import {
  sendContactNotification,
  sendContactConfirmation,
} from "../utils/email";

// Submit a new contact form
export const submitContact = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { name, company, email, phone, interest, message } = req.body;

    // Validate required fields
    if (!name || !company || !email || !interest || !message) {
      return res.status(400).json({
        message: "Preencha todos os campos obrigatórios.",
      });
    }

    // Create new contact entry
    const contact = new Contact({
      name,
      company,
      email,
      phone: phone || "",
      interest,
      message,
      status: "new",
    });

    await contact.save();

    // Create activity log
    await Activity.create({
      type: "newContact",
      title: "Novo contato recebido",
      description: `${name} de ${company} solicitou informações sobre ${interest}.`,
    });

    // Send email notifications
    sendContactNotification(contact).catch((err) =>
      console.error("Error sending admin notification:", err)
    );

    sendContactConfirmation(contact).catch((err) =>
      console.error("Error sending user confirmation:", err)
    );

    return res.status(201).json({
      message: "Formulário de contato enviado com sucesso.",
      contact: {
        id: contact._id,
        name: contact.name,
        company: contact.company,
        email: contact.email,
      },
    });
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return res
      .status(500)
      .json({ message: "Erro ao enviar formulário de contato." });
  }
};

// Get all contacts (admin only)
export const getAllContacts = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    return res.status(200).json({ contacts });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return res.status(500).json({ message: "Erro ao buscar contatos." });
  }
};

// Get a specific contact by ID (admin only)
export const getContactById = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { id } = req.params;

    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({ message: "Contato não encontrado." });
    }

    return res.status(200).json({ contact });
  } catch (error) {
    console.error("Error fetching contact:", error);
    return res.status(500).json({ message: "Erro ao buscar contato." });
  }
};

// Update contact status (admin only)
export const updateContactStatus = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = [
      "new",
      "contacted",
      "qualified",
      "converted",
      "closed",
    ];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Status inválido." });
    }

    const contact = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ message: "Contato não encontrado." });
    }

    return res.status(200).json({
      message: "Status do contato atualizado com sucesso.",
      contact,
    });
  } catch (error) {
    console.error("Error updating contact status:", error);
    return res
      .status(500)
      .json({ message: "Erro ao atualizar status do contato." });
  }
};
