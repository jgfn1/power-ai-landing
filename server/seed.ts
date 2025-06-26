import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User";
import Contact from "./models/Contact";
import Activity from "./models/Activity";
import Metric from "./models/Metric";
import ApiUsage from "./models/ApiUsage";

// Load environment variables
dotenv.config();

// Connect to MongoDB
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/power-ai-landing";

// Seed data
const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Contact.deleteMany({});
    await Activity.deleteMany({});
    await Metric.deleteMany({});
    await ApiUsage.deleteMany({});

    console.log("Cleared existing data");

    // Create admin user
    const admin = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "password", // Will be hashed automatically by the model
      role: "admin",
    });

    // Create demo user
    const demoUser = await User.create({
      name: "Demo User",
      email: "demo@example.com",
      password: "password", // Will be hashed automatically by the model
      role: "user",
    });

    console.log("Created users");

    // Create sample contacts
    const contacts = await Contact.insertMany([
      {
        name: "João Silva",
        company: "Tech Solutions SA",
        email: "joao.silva@example.com",
        phone: "(11) 98765-4321",
        interest: "Consultoria de IA",
        message:
          "Gostaria de saber mais sobre como implementar IA no nosso sistema ERP.",
        status: "new",
      },
      {
        name: "Maria Oliveira",
        company: "Indústrias Futuro",
        email: "maria@example.com",
        phone: "(21) 97654-3210",
        interest: "Automação Industrial",
        message: "Precisamos automatizar nossa linha de produção com IA.",
        status: "contacted",
      },
      {
        name: "Pedro Santos",
        company: "E-commerce Brasil",
        email: "pedro@example.com",
        phone: "(31) 96543-2109",
        interest: "Análise de Dados",
        message:
          "Estamos buscando soluções para melhorar a recomendação de produtos.",
        status: "qualified",
      },
    ]);

    console.log("Created sample contacts");

    // Create sample activities
    const _activities = await Activity.insertMany([
      {
        type: "newUser",
        title: "Novo usuário registrado",
        description: `${demoUser.name} se registrou na plataforma.`,
        user: demoUser._id,
      },
      {
        type: "newContact",
        title: "Novo contato recebido",
        description: `${contacts[0].name} de ${contacts[0].company} solicitou informações.`,
      },
      {
        type: "requestCompleted",
        title: "Requisição completada",
        description: "Análise de dados para E-commerce Brasil concluída.",
        user: admin._id,
      },
      {
        type: "newRequest",
        title: "Nova requisição",
        description: "Iniciada integração para Tech Solutions SA.",
        user: admin._id,
      },
      {
        type: "newContact",
        title: "Novo contato recebido",
        description: `${contacts[1].name} de ${contacts[1].company} solicitou informações.`,
      },
    ]);

    console.log("Created sample activities");

    // Create sample metrics
    const today = new Date();
    const lastMonth = new Date(
      today.getFullYear(),
      today.getMonth() - 1,
      today.getDate()
    );

    const _metrics = await Metric.insertMany([
      {
        type: "totalUsers",
        value: 2853,
        previousValue: 2536,
        percentageChange: 12.5,
        date: today,
      },
      {
        type: "revenue",
        value: 45231.89,
        previousValue: 42194.4,
        percentageChange: 7.2,
        date: today,
      },
      {
        type: "requests",
        value: 124592,
        previousValue: 104349,
        percentageChange: 19.4,
        date: today,
      },
      {
        type: "apiUsage",
        value: 82,
        previousValue: 78,
        percentageChange: 5.2,
        date: today,
      },
      // Last month's data
      {
        type: "totalUsers",
        value: 2536,
        previousValue: 2350,
        percentageChange: 7.9,
        date: lastMonth,
      },
    ]);

    console.log("Created sample metrics");

    // Create sample API usage stats
    const _apiUsageStats = await ApiUsage.insertMany([
      {
        service: "OpenAI",
        count: 450,
        percentage: 45,
        date: today,
      },
      {
        service: "Claude",
        count: 280,
        percentage: 28,
        date: today,
      },
      {
        service: "Gemini",
        count: 150,
        percentage: 15,
        date: today,
      },
      {
        service: "Others",
        count: 120,
        percentage: 12,
        date: today,
      },
    ]);

    console.log("Created sample API usage stats");

    console.log("Database seeded successfully");

    // Close connection
    await mongoose.connection.close();
    console.log("Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Run seed function
seedData();
