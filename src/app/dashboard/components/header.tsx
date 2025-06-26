"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Search, Settings, User } from "lucide-react";
import Notifications from "./notifications";

interface HeaderProps {
  toggleSidebar: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-4 dark:border-gray-800 dark:bg-gray-950 sm:px-6">
      <button
        onClick={toggleSidebar}
        className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 md:hidden"
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle menu</span>
      </button>

      <div className="flex flex-1 items-center gap-4 md:gap-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
          <input
            type="search"
            placeholder="Buscar..."
            className="h-9 w-full rounded-md border border-gray-200 bg-white pl-8 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-950 dark:focus:border-blue-600 dark:focus:ring-blue-600"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-1 items-center justify-end gap-3">
          <Notifications />
          <Link
            href="/dashboard/settings"
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
          >
            <Settings className="h-5 w-5" />
            <span className="sr-only">Configurações</span>
          </Link>
          <button className="flex items-center gap-2 rounded-full p-1.5 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800">
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <User className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </div>
            <span className="sr-only md:not-sr-only md:text-sm">
              Minha Conta
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
