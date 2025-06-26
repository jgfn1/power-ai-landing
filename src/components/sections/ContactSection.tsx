"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Calendar,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { contactService } from "@/lib/services/api";
import { useDemoModal } from "@/lib/context/DemoContext";

// Types for form validation
type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

type FormErrors = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  interest?: string;
};

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { openDemoModal } = useDemoModal();

  // Form state
  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    company: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user types
    if (formErrors[name as keyof FormErrors]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    if (!formValues.name.trim()) {
      errors.name = "Nome é obrigatório";
    }

    if (!formValues.company.trim()) {
      errors.company = "Empresa é obrigatória";
    }

    if (!formValues.email.trim()) {
      errors.email = "Email é obrigatório";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      errors.email = "Email inválido";
    }

    if (!formValues.phone.trim()) {
      errors.phone = "Telefone é obrigatório";
    } else if (!/^\(\d{2}\)\s\d{5}-\d{4}$/.test(formValues.phone)) {
      errors.phone = "Formato: (00) 00000-0000";
    }

    if (!formValues.interest) {
      errors.interest = "Selecione um interesse";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Format phone number
  const formatPhone = (value: string): string => {
    if (!value) return value;

    // Remove all non-digits
    const phoneNumber = value.replace(/\D/g, "");

    // Format as (XX) XXXXX-XXXX
    if (phoneNumber.length <= 2) {
      return `(${phoneNumber}`;
    } else if (phoneNumber.length <= 7) {
      return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2)}`;
    } else if (phoneNumber.length <= 11) {
      return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(
        2,
        7
      )}-${phoneNumber.slice(7, 11)}`;
    }

    // Return the formatted phone number, limited to 11 digits
    return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(
      2,
      7
    )}-${phoneNumber.slice(7, 11)}`;
  };

  // Handle phone input
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      phone: formatPhone(value),
    }));

    // Clear error when user types
    if (formErrors.phone) {
      setFormErrors((prev) => ({
        ...prev,
        phone: undefined,
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset states
    setSubmitSuccess(false);
    setSubmitError(false);

    // Validate form
    if (!validateForm()) {
      return;
    }

    // Set loading state
    setIsSubmitting(true);

    try {
      // Call the real API instead of simulating
      await contactService.submitForm(formValues);

      // Show success
      setSubmitSuccess(true);

      // Reset form after successful submission
      setFormValues({
        name: "",
        company: "",
        email: "",
        phone: "",
        interest: "",
        message: "",
      });
    } catch (error) {
      // Show error
      setSubmitError(true);
      console.error("Error submitting contact form:", error);
    } finally {
      // Stop loading
      setIsSubmitting(false);

      // Reset success message after 5 seconds
      if (submitSuccess) {
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      }
    }
  };

  return (
    <section id="contato" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left column - Contact form */}
            <motion.div
              ref={ref}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8">
                <motion.h2
                  className="text-3xl font-bold mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Entre em{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    Contato
                  </span>
                </motion.h2>
                <motion.p
                  className="text-gray-600 dark:text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Preencha o formulário abaixo e nossa equipe entrará em contato
                  para demonstrar como nossas soluções de IA podem transformar
                  sua operação.
                </motion.p>
              </div>

              {/* Success message */}
              {submitSuccess && (
                <motion.div
                  className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 flex items-center"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Check className="mr-2 h-5 w-5" />
                  <span>
                    Mensagem enviada com sucesso! Entraremos em contato em
                    breve.
                  </span>
                </motion.div>
              )}

              {/* Error message */}
              {submitError && (
                <motion.div
                  className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 flex items-center"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <AlertCircle className="mr-2 h-5 w-5" />
                  <span>
                    Ocorreu um erro ao enviar sua mensagem. Por favor, tente
                    novamente.
                  </span>
                </motion.div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                    >
                      Nome completo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formValues.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border ${
                        formErrors.name
                          ? "border-red-500 dark:border-red-500"
                          : "border-gray-300 dark:border-gray-600"
                      } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
                      placeholder="Seu nome"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.name}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                    >
                      Empresa <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formValues.company}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border ${
                        formErrors.company
                          ? "border-red-500 dark:border-red-500"
                          : "border-gray-300 dark:border-gray-600"
                      } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
                      placeholder="Nome da empresa"
                    />
                    {formErrors.company && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.company}
                      </p>
                    )}
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                    >
                      Email profissional <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formValues.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border ${
                        formErrors.email
                          ? "border-red-500 dark:border-red-500"
                          : "border-gray-300 dark:border-gray-600"
                      } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
                      placeholder="seu@email.com"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.email}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                    >
                      Telefone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formValues.phone}
                      onChange={handlePhoneChange}
                      className={`w-full px-4 py-2 border ${
                        formErrors.phone
                          ? "border-red-500 dark:border-red-500"
                          : "border-gray-300 dark:border-gray-600"
                      } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
                      placeholder="(00) 00000-0000"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.phone}
                      </p>
                    )}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <label
                    htmlFor="interest"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Interesse principal <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={formValues.interest}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border ${
                      formErrors.interest
                        ? "border-red-500 dark:border-red-500"
                        : "border-gray-300 dark:border-gray-600"
                    } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
                  >
                    <option value="" disabled>
                      Selecione uma opção
                    </option>
                    <option value="monitoring">Monitoramento da Rede</option>
                    <option value="prediction">Previsão de Demanda</option>
                    <option value="optimization">Otimização de Recursos</option>
                    <option value="maintenance">Manutenção Preditiva</option>
                    <option value="security">Segurança Cibernética</option>
                    <option value="other">Outro</option>
                  </select>
                  {formErrors.interest && (
                    <p className="mt-1 text-sm text-red-500">
                      {formErrors.interest}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Mensagem (opcional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formValues.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Descreva sua necessidade específica..."
                  ></textarea>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="flex items-center justify-between"
                >
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-medium rounded-lg transition-all ${
                      isSubmitting
                        ? "opacity-70 cursor-not-allowed"
                        : "hover:shadow-lg hover:opacity-90"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="mr-2 animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <span>Enviar mensagem</span>
                        <Send size={18} className="ml-2" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                    onClick={openDemoModal}
                  >
                    <Calendar size={18} className="mr-2" />
                    <span>Agendar Demo</span>
                  </button>
                </motion.div>
              </form>
            </motion.div>

            {/* Right column - Contact info */}
            <motion.div
              className="lg:pl-8"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold mb-6">
                Informações de Contato
              </h3>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg text-blue-600 dark:text-blue-400">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Escritório Central
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      Av. Paulista, 1000, Bela Vista
                      <br />
                      São Paulo - SP, 01310-100
                      <br />
                      Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg text-blue-600 dark:text-blue-400">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Email</h4>
                    <a
                      href="mailto:contato@energyai.com.br"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      contato@energyai.com.br
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Para informações gerais e vendas
                    </p>
                    <a
                      href="mailto:suporte@energyai.com.br"
                      className="text-blue-600 dark:text-blue-400 hover:underline block mt-2"
                    >
                      suporte@energyai.com.br
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Para suporte técnico
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg text-blue-600 dark:text-blue-400">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Telefones</h4>
                    <a
                      href="tel:+551120000000"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      +55 (11) 2000-0000
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Horário comercial (9h às 18h)
                    </p>
                    <a
                      href="tel:+551130000000"
                      className="text-blue-600 dark:text-blue-400 hover:underline block mt-2"
                    >
                      +55 (11) 3000-0000
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Suporte 24/7
                    </p>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="mt-8 rounded-lg overflow-hidden shadow-md h-64 relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0976701966315!2d-46.6550376!3d-23.5638095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1595950264754!5m2!1spt-BR!2sbr"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
