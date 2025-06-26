"use client";

import React, { useState } from "react";
import {
  Search,
  UserPlus,
  Mail,
  MapPin,
  MessageCircle,
  Briefcase,
  FileText,
  Filter,
  UserCircle,
  Plus,
} from "lucide-react";

// Sample team data
const teamMembers = [
  {
    id: 1,
    name: "Ana Silva",
    role: "Gerente de Operações",
    department: "Operações",
    email: "ana.silva@energiai.com.br",
    phone: "+55 11 99876-5432",
    location: "São Paulo, SP",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    stats: {
      projectsCompleted: 23,
      efficiency: "Alta",
      lastActive: "Hoje às 14:30",
    },
    status: "active",
  },
  {
    id: 2,
    name: "Carlos Mendes",
    role: "Engenheiro de Energia",
    department: "Engenharia",
    email: "carlos.mendes@energiai.com.br",
    phone: "+55 11 99345-6789",
    location: "São Paulo, SP",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    stats: {
      projectsCompleted: 18,
      efficiency: "Alta",
      lastActive: "Hoje às 10:15",
    },
    status: "active",
  },
  {
    id: 3,
    name: "Juliana Costa",
    role: "Analista de Dados",
    department: "Tecnologia",
    email: "juliana.costa@energiai.com.br",
    phone: "+55 11 98123-4567",
    location: "Campinas, SP",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    stats: {
      projectsCompleted: 15,
      efficiency: "Média",
      lastActive: "Ontem às 16:20",
    },
    status: "active",
  },
  {
    id: 4,
    name: "Ricardo Santos",
    role: "Técnico de Manutenção",
    department: "Operações",
    email: "ricardo.santos@energiai.com.br",
    phone: "+55 11 97890-1234",
    location: "São Paulo, SP",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    stats: {
      projectsCompleted: 37,
      efficiency: "Alta",
      lastActive: "Hoje às 08:45",
    },
    status: "active",
  },
  {
    id: 5,
    name: "Mariana Oliveira",
    role: "Coordenadora de Sustentabilidade",
    department: "Sustentabilidade",
    email: "mariana.oliveira@energiai.com.br",
    phone: "+55 11 96234-5678",
    location: "Rio de Janeiro, RJ",
    image: "https://randomuser.me/api/portraits/women/17.jpg",
    stats: {
      projectsCompleted: 12,
      efficiency: "Alta",
      lastActive: "Ontem às 14:10",
    },
    status: "away",
  },
  {
    id: 6,
    name: "Felipe Martins",
    role: "Engenheiro de Energia Solar",
    department: "Engenharia",
    email: "felipe.martins@energiai.com.br",
    phone: "+55 11 95678-9012",
    location: "Belo Horizonte, MG",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    stats: {
      projectsCompleted: 9,
      efficiency: "Média",
      lastActive: "Anteontem às 11:30",
    },
    status: "offline",
  },
  {
    id: 7,
    name: "Luciana Ferreira",
    role: "Analista de Eficiência Energética",
    department: "Operações",
    email: "luciana.ferreira@energiai.com.br",
    phone: "+55 11 94321-8765",
    location: "São Paulo, SP",
    image: "https://randomuser.me/api/portraits/women/41.jpg",
    stats: {
      projectsCompleted: 21,
      efficiency: "Alta",
      lastActive: "Hoje às 09:20",
    },
    status: "active",
  },
  {
    id: 8,
    name: "Bruno Lima",
    role: "Desenvolvedor de Sistemas IoT",
    department: "Tecnologia",
    email: "bruno.lima@energiai.com.br",
    phone: "+55 11 93456-7890",
    location: "Campinas, SP",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
    stats: {
      projectsCompleted: 14,
      efficiency: "Alta",
      lastActive: "Hoje às 13:45",
    },
    status: "active",
  },
];

// Departments for filtering
const departments = [
  "Todos",
  "Operações",
  "Engenharia",
  "Tecnologia",
  "Sustentabilidade",
];

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("Todos");
  const [selectedMember, setSelectedMember] = useState(null);
  const [showMemberDetails, setShowMemberDetails] = useState(false);

  // Filter team members based on search and department
  const filteredMembers = teamMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment =
      selectedDepartment === "Todos" ||
      member.department === selectedDepartment;

    return matchesSearch && matchesDepartment;
  });

  // Handle member selection
  const handleMemberClick = (member) => {
    setSelectedMember(member);
    setShowMemberDetails(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Equipe
        </h2>
        <div className="mt-3 sm:mt-0 flex items-center space-x-3">
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
            <Filter className="h-4 w-4 mr-2" />
            <span>Filtrar</span>
          </button>
          <button className="inline-flex items-center px-3 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none">
            <UserPlus className="h-4 w-4 mr-2" />
            <span>Adicionar Membro</span>
          </button>
        </div>
      </div>

      {/* Search and filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-4 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white sm:text-sm"
              placeholder="Buscar por nome, cargo ou email"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 dark:border-gray-600 rounded-md leading-6 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Team members grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow duration-300 cursor-pointer"
            onClick={() => handleMemberClick(member)}
          >
            <div className="p-4">
              <div className="flex items-center">
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-gray-800 ${
                      member.status === "active"
                        ? "bg-green-500"
                        : member.status === "away"
                        ? "bg-yellow-500"
                        : "bg-gray-400"
                    }`}
                  ></div>
                </div>
                <div className="ml-3">
                  <h3 className="text-base font-medium text-gray-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {member.role}
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Briefcase className="h-4 w-4 mr-2" />
                  <span>{member.department}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Mail className="h-4 w-4 mr-2" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{member.location}</span>
                </div>
              </div>
              <div className="mt-4 border-t border-gray-200 dark:border-gray-700 pt-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                    <FileText className="h-4 w-4" />
                    <span>{member.stats.projectsCompleted} projetos</span>
                  </div>
                  <div
                    className={`text-sm font-medium ${
                      member.stats.efficiency === "Alta"
                        ? "text-green-600 dark:text-green-400"
                        : member.stats.efficiency === "Média"
                        ? "text-yellow-600 dark:text-yellow-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {member.stats.efficiency}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
          <UserCircle className="h-12 w-12 mx-auto text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
            Nenhum membro encontrado
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Tente ajustar seus filtros ou adicione um novo membro à equipe.
          </p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Membro
            </button>
          </div>
        </div>
      )}

      {/* Member details modal */}
      {showMemberDetails && selectedMember && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 text-center">
            <div
              className="fixed inset-0 bg-gray-900/75 backdrop-blur-sm transition-opacity"
              onClick={() => setShowMemberDetails(false)}
            ></div>

            <div className="inline-block bg-white dark:bg-gray-800 rounded-lg text-left shadow-xl transform transition-all sm:max-w-lg sm:w-full overflow-hidden">
              <div className="bg-gray-50 dark:bg-gray-700 px-4 py-5 border-b border-gray-200 dark:border-gray-600 sm:px-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">
                    Detalhes do Membro
                  </h3>
                  <button
                    className="rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={() => setShowMemberDetails(false)}
                  >
                    <span className="sr-only">Fechar</span>
                    <svg
                      className="h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <div className="flex items-center mb-4">
                      <img
                        src={selectedMember.image}
                        alt={selectedMember.name}
                        className="h-16 w-16 rounded-full object-cover"
                      />
                      <div className="ml-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          {selectedMember.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {selectedMember.role}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
                      <dl className="divide-y divide-gray-200 dark:divide-gray-700">
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Departamento
                          </dt>
                          <dd className="text-sm text-gray-900 dark:text-white">
                            {selectedMember.department}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Email
                          </dt>
                          <dd className="text-sm text-gray-900 dark:text-white">
                            {selectedMember.email}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Telefone
                          </dt>
                          <dd className="text-sm text-gray-900 dark:text-white">
                            {selectedMember.phone}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Localização
                          </dt>
                          <dd className="text-sm text-gray-900 dark:text-white">
                            {selectedMember.location}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Projetos Concluídos
                          </dt>
                          <dd className="text-sm text-gray-900 dark:text-white">
                            {selectedMember.stats.projectsCompleted}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Eficiência
                          </dt>
                          <dd
                            className={`text-sm font-medium ${
                              selectedMember.stats.efficiency === "Alta"
                                ? "text-green-600 dark:text-green-400"
                                : selectedMember.stats.efficiency === "Média"
                                ? "text-yellow-600 dark:text-yellow-400"
                                : "text-red-600 dark:text-red-400"
                            }`}
                          >
                            {selectedMember.stats.efficiency}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Última atividade
                          </dt>
                          <dd className="text-sm text-gray-900 dark:text-white">
                            {selectedMember.stats.lastActive}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Mensagem
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-800 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setShowMemberDetails(false)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
