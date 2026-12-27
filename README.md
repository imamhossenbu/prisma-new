<div align="center">

<img src="docs/images/cover.webp" width="100%" alt="Prisma and PostgreSQL Practice cover with a sample of its code">

# Prisma and PostgreSQL Practice

**Learning Prisma ORM with PostgreSQL, Express and TypeScript**

<img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma">
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL">

</div>

---

## What is inside

- User model with migrations
- Seed script
- `GET /users` with an `OR` filter on nationality and age

## Run locally

```bash
git clone https://github.com/imamhossenbu/prisma-new.git
cd prisma-new
```

Create a `.env` file with your own values:

```env
DATABASE_URL=
```

Then start it:

```bash
npm install
npx prisma migrate dev
npm start
```
