# Power AI Landing

Este projeto é um site de landing page e dashboard para uma empresa de soluções de IA.

## Tecnologias Utilizadas

### Frontend

- Next.js 15
- React 19
- TypeScript
- TailwindCSS
- Framer Motion
- Lucide React
- Recharts

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Nodemailer

## Requisitos

- Node.js 16+
- MongoDB 5+

## Executando o Projeto

### Configuração Inicial

1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/power-ai-landing.git
cd power-ai-landing
```

2. Instale as dependências

```bash
npm install
```

3. Configure as variáveis de ambiente

   - Crie um arquivo `.env.local` na raiz do projeto para as variáveis do frontend
   - O arquivo `.env` já contém as variáveis para o backend (atualize conforme necessário)

4. Inicialize o banco de dados com dados de exemplo

```bash
npm run server:seed
```

### Desenvolvimento

Para executar o projeto em modo de desenvolvimento:

```bash
# Para executar apenas o frontend
npm run dev

# Para executar apenas o backend
npm run server:dev

# Para executar frontend e backend juntos
npm run dev:all
```

### Produção

Para construir o projeto para produção:

```bash
# Build do frontend
npm run build

# Build do backend
npm run server:build

# Iniciar servidor de produção (frontend)
npm start

# Iniciar servidor de produção (backend)
npm run server:start
```

## Estrutura do Projeto

### Frontend

- `/src/app`: Páginas da aplicação (incluindo dashboard)
- `/src/components`: Componentes reutilizáveis
- `/src/lib`: Utilitários, hooks e serviços

### Backend

- `/server/models`: Modelos de dados MongoDB
- `/server/routes`: Rotas da API
- `/server/controllers`: Controladores para manipulação das requisições
- `/server/middleware`: Middlewares (autenticação, etc.)
- `/server/utils`: Utilitários (JWT, email, etc.)

## Contas de Demonstração

- **Admin**: admin@example.com / password
- **Usuário**: demo@example.com / password

## Funcionalidades

- Landing page moderna com animações
- Formulário de contato com validação
- Sistema de autenticação completo
- Dashboard com métricas e gráficos
- API RESTful completa
- Armazenamento de dados em MongoDB
