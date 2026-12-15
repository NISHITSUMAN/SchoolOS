-- CreateEnum
CREATE TYPE "AcademicTermStatus" AS ENUM ('active', 'inactive');

-- AlterTable
ALTER TABLE "academicTerms" ADD COLUMN     "status" "AcademicTermStatus" NOT NULL DEFAULT 'active';
