"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Loader2, Check, AlertCircle } from "lucide-react";
import { demoService } from "@/lib/services/api";

type DemoScheduleModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

// Form values type
type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  interests: string[];
  message: string;
};

// Form errors type
type FormErrors = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  interests?: string;
};

// Available time slots for demo
const timeSlots = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
];

// Interest options
const interestOptions = [
  { id: "monitoring", label: "Monitoramento da Rede" },
  { id: "prediction", label: "Previsão de Demanda" },
  { id: "optimization", label: "Otimização de Recursos" },
  { id: "maintenance", label: "Manutenção Preditiva" },
  { id: "security", label: "Segurança Cibernética" },
  { id: "other", label: "Outro" },
];

export default function DemoScheduleModal({
  isOpen,
  onClose,
}: DemoScheduleModalProps) {
  // Form state
  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    company: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    interests: [],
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

  // Handle checkbox changes for interests
  const handleInterestChange = (id: string) => {
    setFormValues((prev) => {
      const interests = [...prev.interests];
      if (interests.includes(id)) {
        return { ...prev, interests: interests.filter((i) => i !== id) };
      } else {
        return { ...prev, interests: [...interests, id] };
      }
    });

    // Clear interest error
    if (formErrors.interests) {
      setFormErrors((prev) => ({
        ...prev,
        interests: undefined,
      }));
    }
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

  // Calculate minimum date (today)
  const today = new Date();
  const minDate = today.toISOString().split("T")[0];

  // Calculate maximum date (3 months from now)
  const maxDate = new Date(today.setMonth(today.getMonth() + 3))
    .toISOString()
    .split("T")[0];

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

    if (!formValues.preferredDate) {
      errors.preferredDate = "Selecione uma data";
    }

    if (!formValues.preferredTime) {
      errors.preferredTime = "Selecione um horário";
    }

    if (formValues.interests.length === 0) {
      errors.interests = "Selecione pelo menos um interesse";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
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
      // Call the API service
      await demoService.scheduleDemo(formValues);

      // Show success
      setSubmitSuccess(true);

      // Reset form after successful submission
      setFormValues({
        name: "",
        company: "",
        email: "",
        phone: "",
        preferredDate: "",
        preferredTime: "",
        interests: [],
        message: "",
      });

      // Close modal after a short delay
      setTimeout(() => {
        onClose();
        // Reset success state after modal closes
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 300);
      }, 2000);
    } catch (error) {
      // Show error
      setSubmitError(true);
      console.error("Error scheduling demo:", error);
    } finally {
      // Stop loading
      setIsSubmitting(false);
    }
  };

  // Handle modal close
  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      // Reset form values and errors after animation
      setTimeout(() => {
        setFormValues({
          name: "",
          company: "",
          email: "",
          phone: "",
          preferredDate: "",
          preferredTime: "",
          interests: [],
          message: "",
        });
        setFormErrors({});
        setSubmitSuccess(false);
        setSubmitError(false);
      }, 300);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on modal content
            >
              {/* Modal header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    Agendar
                  </span>{" "}
                  Demo Personalizada
                </h2>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  disabled={isSubmitting}
                >
                  <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {/* Modal body */}
              <div className="p-6">
                {/* Success message */}
                {submitSuccess && (
                  <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 flex items-center">
                    <Check className="mr-2 h-5 w-5" />
                    <span>
                      Demo agendada com sucesso! Você receberá um email de
                      confirmação em breve.
                    </span>
                  </div>
                )}

                {/* Error message */}
                {submitError && (
                  <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 flex items-center">
                    <AlertCircle className="mr-2 h-5 w-5" />
                    <span>
                      Ocorreu um erro ao agendar sua demo. Por favor, tente
                      novamente.
                    </span>
                  </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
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
                        disabled={isSubmitting}
                      />
                      {formErrors.name && (
                        <p className="mt-1 text-sm text-red-500">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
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
                        disabled={isSubmitting}
                      />
                      {formErrors.company && (
                        <p className="mt-1 text-sm text-red-500">
                          {formErrors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                      >
                        Email profissional{" "}
                        <span className="text-red-500">*</span>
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
                        disabled={isSubmitting}
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-sm text-red-500">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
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
                        disabled={isSubmitting}
                      />
                      {formErrors.phone && (
                        <p className="mt-1 text-sm text-red-500">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                      >
                        Data preferida <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="date"
                          id="preferredDate"
                          name="preferredDate"
                          value={formValues.preferredDate}
                          onChange={handleChange}
                          min={minDate}
                          max={maxDate}
                          className={`w-full px-4 py-2 pl-10 border ${
                            formErrors.preferredDate
                              ? "border-red-500 dark:border-red-500"
                              : "border-gray-300 dark:border-gray-600"
                          } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
                          disabled={isSubmitting}
                        />
                      </div>
                      {formErrors.preferredDate && (
                        <p className="mt-1 text-sm text-red-500">
                          {formErrors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                      >
                        Horário preferido{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formValues.preferredTime}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 pl-10 border ${
                            formErrors.preferredTime
                              ? "border-red-500 dark:border-red-500"
                              : "border-gray-300 dark:border-gray-600"
                          } rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white appearance-none`}
                          disabled={isSubmitting}
                        >
                          <option value="" disabled>
                            Selecione um horário
                          </option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                      {formErrors.preferredTime && (
                        <p className="mt-1 text-sm text-red-500">
                          {formErrors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Interesses <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {interestOptions.map((option) => (
                        <div key={option.id} className="flex items-center">
                          <input
                            type="checkbox"
                            id={`interest-${option.id}`}
                            checked={formValues.interests.includes(option.id)}
                            onChange={() => handleInterestChange(option.id)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            disabled={isSubmitting}
                          />
                          <label
                            htmlFor={`interest-${option.id}`}
                            className="ml-2 text-sm text-gray-700 dark:text-gray-300"
                          >
                            {option.label}
                          </label>
                        </div>
                      ))}
                    </div>
                    {formErrors.interests && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.interests}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                    >
                      Mensagem (opcional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formValues.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                      placeholder="Detalhes adicionais sobre sua necessidade..."
                      disabled={isSubmitting}
                    ></textarea>
                  </div>

                  <div className="flex justify-end">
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
                          <Calendar size={18} className="mr-2" />
                          <span>Agendar Demo</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
