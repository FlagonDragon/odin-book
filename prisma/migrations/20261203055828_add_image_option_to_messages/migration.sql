-- AlterTable
ALTER TABLE "Message" ADD COLUMN     "image" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "source" INTEGER,
ALTER COLUMN "content" DROP NOT NULL;
