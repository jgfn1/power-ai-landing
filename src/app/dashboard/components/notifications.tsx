"use client";

import React, { useState } from "react";
import { Bell, X, ChevronDown, ChevronUp } from "lucide-react";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "alert" | "info" | "success";
}

export default function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "Alerta de Consumo Elevado",
      message:
        "Unidade SP-001 registrou consumo 25% acima do normal nas últimas 2 horas.",
      time: "Há 20 minutos",
      read: false,
      type: "alert",
    },
    {
      id: 2,
      title: "Manutenção Programada",
      message:
        "Manutenção preventiva agendada para o sistema de refrigeração em 15/11/2023.",
      time: "Há 2 horas",
      read: false,
      type: "info",
    },
    {
      id: 3,
      title: "Meta de Eficiência Atingida",
      message:
        "Parabéns! A unidade RJ-002 atingiu a meta mensal de eficiência energética.",
      time: "Há 1 dia",
      read: true,
      type: "success",
    },
    {
      id: 4,
      title: "Atualização do Sistema",
      message:
        "Nova versão do dashboard disponível com melhorias de desempenho.",
      time: "Há 3 dias",
      read: true,
      type: "info",
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) return;

    // Mark all as read when closing
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getTypeStyles = (type: Notification["type"]) => {
    switch (type) {
      case "alert":
        return "bg-red-100 dark:bg-red-900/20 border-red-300 dark:border-red-800";
      case "success":
        return "bg-green-100 dark:bg-green-900/20 border-green-300 dark:border-green-800";
      case "info":
      default:
        return "bg-blue-100 dark:bg-blue-900/20 border-blue-300 dark:border-blue-800";
    }
  };

  return (
    <div className="relative">
      <button
        className="p-2 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white relative"
        onClick={toggleOpen}
        aria-expanded={isOpen}
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-800" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Notificações
            </h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {unreadCount} não lida{unreadCount !== 1 ? "s" : ""}
                </span>
              )}
              {isOpen ? (
                <ChevronUp className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              )}
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 border-b border-gray-200 dark:border-gray-700 ${
                    !notification.read ? "bg-gray-50 dark:bg-gray-700/50" : ""
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                      {notification.title}
                    </h4>
                    <button
                      onClick={() => removeNotification(notification.id)}
                      className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p
                    className={`text-xs ${
                      !notification.read ? "font-medium" : ""
                    } text-gray-600 dark:text-gray-300 mb-1`}
                  >
                    {notification.message}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {notification.time}
                    </span>
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Marcar como lida
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                Nenhuma notificação
              </div>
            )}
          </div>
          <div className="p-2 border-t border-gray-200 dark:border-gray-700">
            <button className="block w-full text-center text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 py-1">
              Ver todas as notificações
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
