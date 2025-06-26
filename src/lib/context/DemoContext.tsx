"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import DemoScheduleModal from "@/components/DemoScheduleModal";

type DemoContextType = {
  isModalOpen: boolean;
  openDemoModal: () => void;
  closeDemoModal: () => void;
};

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDemoModal = () => {
    setIsModalOpen(true);
  };

  const closeDemoModal = () => {
    setIsModalOpen(false);
  };

  return (
    <DemoContext.Provider
      value={{
        isModalOpen,
        openDemoModal,
        closeDemoModal,
      }}
    >
      {children}
      <DemoScheduleModal isOpen={isModalOpen} onClose={closeDemoModal} />
    </DemoContext.Provider>
  );
}

export function useDemoModal() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error("useDemoModal must be used within a DemoProvider");
  }
  return context;
}
