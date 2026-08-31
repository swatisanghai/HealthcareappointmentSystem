-- AlterTable
ALTER TABLE "Doctor" ALTER COLUMN "specialization" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Patient" ALTER COLUMN "dateOfBirth" DROP NOT NULL,
ALTER COLUMN "phone" DROP NOT NULL;
