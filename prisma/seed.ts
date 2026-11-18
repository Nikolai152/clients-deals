import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { compare, hash } from "bcryptjs";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const email = "nikolas@mail.ru";
  const password = "Client!HiNikolay55";

  if ([...password].length < 10 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error(
      "Test password must contain at least 10 characters and at most 72 UTF-8 bytes",
    );
  }

  const passwordHash = await hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
    },
    create: {
      email,
      passwordHash,
    },
  });

  const passwordMatches = await compare(password, user.passwordHash);

  console.log("Test user:", { id: user.id, email: user.email });
  console.log("Test password matches stored hash:", passwordMatches);

  const clients = [
    {
      name: "ООО «Вектор»",
      code: "CL-001",
      deals: [
        {
          number: "DEAL-001",
          date: "2026-11-01",
          amount: "15000.00",
          description: "Разработка страницы каталога",
        },
        {
          number: "DEAL-002",
          date: "2026-11-05",
          amount: "8500.50",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Горизонт»",
      code: "CL-002",
      deals: [
        {
          number: "DEAL-003",
          date: "2026-11-01",
          amount: "42000.00",
          description: "Разработка личного кабинета",
        },
        {
          number: "DEAL-004",
          date: "2026-11-10",
          amount: "12000.75",
          description: "Обновление интерфейса",
        },
      ],
    },
    {
      name: "ИП Смирнов",
      code: "CL-003",
      deals: [
        {
          number: "DEAL-005",
          date: "2026-11-05",
          amount: "5000.00",
          description: null,
        },
        {
          number: "DEAL-006",
          date: "2026-11-15",
          amount: "23500.00",
          description: "Разработка формы оформления заказа",
        },
      ],
    },
    {
      name: "ООО «Альфа»",
      code: "CL-004",
      deals: [
        {
          number: "DEAL-007",
          date: "2026-11-01",
          amount: "18000.00",
          description: "Разработка каталога",
        },
        {
          number: "DEAL-008",
          date: "2026-11-05",
          amount: "7500.50",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Бета»",
      code: "CL-005",
      deals: [
        {
          number: "DEAL-009",
          date: "2026-11-02",
          amount: "25000.00",
          description: "Разработка формы заказа",
        },
        {
          number: "DEAL-010",
          date: "2026-11-10",
          amount: "4200.75",
          description: "Обновление страницы контактов",
        },
      ],
    },
    {
      name: "ООО «Гамма»",
      code: "CL-006",
      deals: [
        {
          number: "DEAL-011",
          date: "2026-11-03",
          amount: "36000.00",
          description: "Разработка личного кабинета",
        },
        {
          number: "DEAL-012",
          date: "2026-11-15",
          amount: "9800.00",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Дельта»",
      code: "CL-007",
      deals: [
        {
          number: "DEAL-013",
          date: "2026-11-01",
          amount: "14500.25",
          description: "Обновление каталога",
        },
        {
          number: "DEAL-014",
          date: "2026-11-05",
          amount: "6000.00",
          description: "Настройка формы обратной связи",
        },
      ],
    },
    {
      name: "ООО «Омега»",
      code: "CL-008",
      deals: [
        {
          number: "DEAL-015",
          date: "2026-11-02",
          amount: "48000.00",
          description: "Разработка сайта компании",
        },
        {
          number: "DEAL-016",
          date: "2026-11-10",
          amount: "3500.50",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Спектр»",
      code: "CL-009",
      deals: [
        {
          number: "DEAL-017",
          date: "2026-11-03",
          amount: "21000.00",
          description: "Разработка страницы услуг",
        },
        {
          number: "DEAL-018",
          date: "2026-11-15",
          amount: "8200.75",
          description: "Адаптация интерфейса",
        },
      ],
    },
    {
      name: "ООО «Меридиан»",
      code: "CL-010",
      deals: [
        {
          number: "DEAL-019",
          date: "2026-11-01",
          amount: "32000.00",
          description: "Разработка раздела новостей",
        },
        {
          number: "DEAL-020",
          date: "2026-11-05",
          amount: "5500.00",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Орбита»",
      code: "CL-011",
      deals: [
        {
          number: "DEAL-021",
          date: "2026-11-02",
          amount: "16500.50",
          description: "Разработка страницы проекта",
        },
        {
          number: "DEAL-022",
          date: "2026-11-10",
          amount: "7200.00",
          description: "Обновление навигации",
        },
      ],
    },
    {
      name: "ООО «Импульс»",
      code: "CL-012",
      deals: [
        {
          number: "DEAL-023",
          date: "2026-11-03",
          amount: "27000.00",
          description: "Разработка формы заявки",
        },
        {
          number: "DEAL-024",
          date: "2026-11-15",
          amount: "4600.25",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Маяк»",
      code: "CL-013",
      deals: [
        {
          number: "DEAL-025",
          date: "2026-11-01",
          amount: "12000.00",
          description: "Разработка страницы компании",
        },
      ],
    },
    {
      name: "ООО «Север»",
      code: "CL-014",
      deals: [
        {
          number: "DEAL-026",
          date: "2026-11-05",
          amount: "19500.50",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Юг»",
      code: "CL-015",
      deals: [
        {
          number: "DEAL-027",
          date: "2026-11-10",
          amount: "8500.00",
          description: "Обновление формы заказа",
        },
      ],
    },
    {
      name: "ООО «Восток»",
      code: "CL-016",
      deals: [
        {
          number: "DEAL-028",
          date: "2026-11-15",
          amount: "43000.75",
          description: "Разработка кабинета партнёра",
        },
      ],
    },
    {
      name: "ООО «Запад»",
      code: "CL-017",
      deals: [
        {
          number: "DEAL-029",
          date: "2026-11-01",
          amount: "6400.00",
          description: null,
        },
      ],
    },
    {
      name: "ООО «Контур»",
      code: "CL-018",
      deals: [
        {
          number: "DEAL-030",
          date: "2026-11-05",
          amount: "28500.00",
          description: "Разработка раздела документов",
        },
      ],
    },
    {
      name: "ООО «Парус»",
      code: "CL-019",
      deals: [
        {
          number: "DEAL-031",
          date: "2026-11-10",
          amount: "11000.25",
          description: "Обновление карточки товара",
        },
      ],
    },
    {
      name: "ИП Иванов",
      code: "CL-020",
      deals: [
        {
          number: "DEAL-032",
          date: "2026-11-15",
          amount: "5000.00",
          description: null,
        },
      ],
    },
    {
      name: "ИП Петров",
      code: "CL-021",
      deals: [
        {
          number: "DEAL-033",
          date: "2026-11-01",
          amount: "9300.50",
          description: "Разработка страницы портфолио",
        },
      ],
    },
    {
      name: "ИП Соколов",
      code: "CL-022",
      deals: [
        {
          number: "DEAL-034",
          date: "2026-11-05",
          amount: "15000.00",
          description: "Разработка формы записи",
        },
      ],
    },
    {
      name: "ИП Кузнецов",
      code: "CL-023",
      deals: [
        {
          number: "DEAL-035",
          date: "2026-11-10",
          amount: "7800.75",
          description: null,
        },
      ],
    },
  ];

  for (const clientData of clients) {
    const client = await prisma.client.upsert({
      where: { code: clientData.code },
      update: {},
      create: {
        name: clientData.name,
        code: clientData.code,
      },
    });

    for (const deal of clientData.deals) {
      await prisma.deal.upsert({
        where: { number: deal.number },
        update: {},
        create: {
          ...deal,
          date: new Date(`${deal.date}T00:00:00.000Z`),
          clientId: client.id,
        },
      });
    }
  }

  console.log("Test clients and deals");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
