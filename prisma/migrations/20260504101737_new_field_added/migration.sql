-- AlterTable
ALTER TABLE "User" ADD COLUMN     "age" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "isMarried" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "nationality" TEXT NOT NULL DEFAULT 'Bangladesh';
