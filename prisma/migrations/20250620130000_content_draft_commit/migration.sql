-- AlterTable
ALTER TABLE "ContentDraft" ADD COLUMN "commitSha" TEXT,
ADD COLUMN "commitUrl" TEXT,
ADD COLUMN "commitError" TEXT;
