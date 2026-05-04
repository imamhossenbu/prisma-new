import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function seed() {
  await prisma.user.createMany({
    data: [
      {
        name: "Imam Hossen",
        email: "imam1@gmail.com",
        age: 21,
        nationality: "Bangladesh",
        isMarried: false,
      },
      {
        name: "Rakib Hasan",
        email: "rakib@gmail.com",
        age: 25,
        nationality: "Bangladesh",
        isMarried: false,
      },
      {
        name: "Sajid Khan",
        email: "sajid@gmail.com",
        age: 30,
        nationality: "India",
        isMarried: true,
      },
      {
        name: "Nusrat Jahan",
        email: "nusrat@gmail.com",
        age: 27,
        nationality: "Bangladesh",
        isMarried: true,
      },
      {
        name: "Arif Hossain",
        email: "arif@gmail.com",
        age: 22,
        nationality: "Bangladesh",
        isMarried: false,
      },
      {
        name: "Mehedi Hasan",
        email: "mehedi@gmail.com",
        age: 28,
        nationality: "Pakistan",
        isMarried: true,
      },
      {
        name: "Tanvir Ahmed",
        email: "tanvir@gmail.com",
        age: 24,
        nationality: "Bangladesh",
        isMarried: false,
      },
      {
        name: "Rafiq Uddin",
        email: "rafiq@gmail.com",
        age: 35,
        nationality: "India",
        isMarried: true,
      },
      {
        name: "Shakil Ahmed",
        email: "shakil@gmail.com",
        age: 26,
        nationality: "Bangladesh",
        isMarried: false,
      },
      {
        name: "Fahim Rahman",
        email: "fahim@gmail.com",
        age: 29,
        nationality: "Bangladesh",
        isMarried: true,
      },
    ],
    skipDuplicates: true,
  });
}

seed()
  .then(async () => {
    console.log("✅ Seed completed");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed error:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
