"use client";

import React from "react";
import { Calendar as CalendarIcon } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Calendário de Eventos
        </h2>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-center">
          <CalendarIcon className="h-12 w-12 text-blue-500 mr-4" />
          <p className="text-lg text-gray-700 dark:text-gray-300">
            O calendário será implementado em breve.
          </p>
        </div>
      </div>
    </div>
  );
}
