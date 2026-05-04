import express from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const app = express();
app.use(express.json());
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

app.get("/users", async (_, res) => {
  const users = await prisma.user.findMany({
    where: {
      OR: [{ nationality: "India" }, { age: { gt: 40 } }],
    },
  });
  res.json(users);
});

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
