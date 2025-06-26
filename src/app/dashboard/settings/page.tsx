"use client";

import React, { useState } from "react";
import {
  User,
  Lock,
  Bell,
  Monitor,
  Sun,
  Moon,
  Laptop,
  EyeOff,
  Mail,
  Save,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("conta");
  const [theme, setTheme] = useState("system");
  const [notifications, setNotifications] = useState({
    email: true,
    app: true,
    maintenance: true,
    reports: false,
    tips: true,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Configurações
        </h2>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          {/* Sidebar */}
          <div className="sm:w-64 border-b sm:border-b-0 sm:border-r border-gray-200 dark:border-gray-700">
            <nav className="flex sm:flex-col">
              <button
                onClick={() => setActiveTab("conta")}
                className={`px-4 py-3 text-sm font-medium flex items-center sm:border-l-4 ${
                  activeTab === "conta"
                    ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/20"
                }`}
              >
                <User className="h-5 w-5 mr-2" />
                <span>Conta</span>
              </button>
              <button
                onClick={() => setActiveTab("seguranca")}
                className={`px-4 py-3 text-sm font-medium flex items-center sm:border-l-4 ${
                  activeTab === "seguranca"
                    ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/20"
                }`}
              >
                <Lock className="h-5 w-5 mr-2" />
                <span>Segurança</span>
              </button>
              <button
                onClick={() => setActiveTab("notificacoes")}
                className={`px-4 py-3 text-sm font-medium flex items-center sm:border-l-4 ${
                  activeTab === "notificacoes"
                    ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/20"
                }`}
              >
                <Bell className="h-5 w-5 mr-2" />
                <span>Notificações</span>
              </button>
              <button
                onClick={() => setActiveTab("aparencia")}
                className={`px-4 py-3 text-sm font-medium flex items-center sm:border-l-4 ${
                  activeTab === "aparencia"
                    ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/20"
                }`}
              >
                <Monitor className="h-5 w-5 mr-2" />
                <span>Aparência</span>
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            {activeTab === "conta" && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Configurações da Conta
                </h3>
                <form className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Nome
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      defaultValue="João da Silva"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      defaultValue="joao.silva@energiai.com.br"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="role"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Cargo
                    </label>
                    <input
                      type="text"
                      name="role"
                      id="role"
                      defaultValue="Gerente de Operações"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      readOnly
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="language"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Idioma
                    </label>
                    <select
                      id="language"
                      name="language"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    >
                      <option>Português (Brasil)</option>
                      <option>English</option>
                      <option>Español</option>
                    </select>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Alterações
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "seguranca" && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Segurança
                </h3>
                <form className="space-y-6">
                  <div>
                    <label
                      htmlFor="current-password"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Senha Atual
                    </label>
                    <input
                      type="password"
                      name="current-password"
                      id="current-password"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="new-password"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Nova Senha
                    </label>
                    <input
                      type="password"
                      name="new-password"
                      id="new-password"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="confirm-password"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Confirmar Nova Senha
                    </label>
                    <input
                      type="password"
                      name="confirm-password"
                      id="confirm-password"
                      className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="relative flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="two-factor"
                          name="two-factor"
                          type="checkbox"
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="two-factor"
                          className="font-medium text-gray-700 dark:text-gray-300"
                        >
                          Autenticação de dois fatores
                        </label>
                        <p className="text-gray-500 dark:text-gray-400">
                          Aumente a segurança da sua conta exigindo um código
                          além da senha.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Alterações
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "notificacoes" && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Notificações
                </h3>
                <form className="space-y-6">
                  <div className="space-y-4">
                    <div className="relative flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="email-notif"
                          name="email-notif"
                          type="checkbox"
                          checked={notifications.email}
                          onChange={() =>
                            setNotifications({
                              ...notifications,
                              email: !notifications.email,
                            })
                          }
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="email-notif"
                          className="font-medium text-gray-700 dark:text-gray-300"
                        >
                          Receber notificações por email
                        </label>
                        <p className="text-gray-500 dark:text-gray-400">
                          Receba atualizações importantes diretamente em seu
                          email.
                        </p>
                      </div>
                    </div>
                    <div className="relative flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="app-notif"
                          name="app-notif"
                          type="checkbox"
                          checked={notifications.app}
                          onChange={() =>
                            setNotifications({
                              ...notifications,
                              app: !notifications.app,
                            })
                          }
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="app-notif"
                          className="font-medium text-gray-700 dark:text-gray-300"
                        >
                          Notificações no aplicativo
                        </label>
                        <p className="text-gray-500 dark:text-gray-400">
                          Receba alertas e atualizações enquanto usa o
                          dashboard.
                        </p>
                      </div>
                    </div>
                    <div className="relative flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="maint-notif"
                          name="maint-notif"
                          type="checkbox"
                          checked={notifications.maintenance}
                          onChange={() =>
                            setNotifications({
                              ...notifications,
                              maintenance: !notifications.maintenance,
                            })
                          }
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="maint-notif"
                          className="font-medium text-gray-700 dark:text-gray-300"
                        >
                          Alertas de manutenção
                        </label>
                        <p className="text-gray-500 dark:text-gray-400">
                          Seja notificado sobre manutenções programadas e
                          recomendadas.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Preferências
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "aparencia" && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Configurações de Aparência
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Tema
                    </label>
                    <div className="mt-2 space-y-3">
                      <div className="flex items-center">
                        <input
                          id="theme-light"
                          name="theme"
                          type="radio"
                          checked={theme === "light"}
                          onChange={() => setTheme("light")}
                          className="h-4 w-4 text-blue-600 border-gray-300"
                        />
                        <label
                          htmlFor="theme-light"
                          className="ml-3 flex items-center"
                        >
                          <Sun className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Claro
                          </span>
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="theme-dark"
                          name="theme"
                          type="radio"
                          checked={theme === "dark"}
                          onChange={() => setTheme("dark")}
                          className="h-4 w-4 text-blue-600 border-gray-300"
                        />
                        <label
                          htmlFor="theme-dark"
                          className="ml-3 flex items-center"
                        >
                          <Moon className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Escuro
                          </span>
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="theme-system"
                          name="theme"
                          type="radio"
                          checked={theme === "system"}
                          onChange={() => setTheme("system")}
                          className="h-4 w-4 text-blue-600 border-gray-300"
                        />
                        <label
                          htmlFor="theme-system"
                          className="ml-3 flex items-center"
                        >
                          <Laptop className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Sistema
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="relative flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="compact-view"
                          name="compact-view"
                          type="checkbox"
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="compact-view"
                          className="font-medium text-gray-700 dark:text-gray-300"
                        >
                          Modo compacto
                        </label>
                        <p className="text-gray-500 dark:text-gray-400">
                          Utilize menos espaço entre elementos para visualizar
                          mais conteúdo na tela.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Preferências
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
