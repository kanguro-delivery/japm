-- Widen prompt/asset text columns from TEXT (64 KB) to MEDIUMTEXT (16 MB), and
-- fix columns that defaulted to VARCHAR(191). Every change only widens the type;
-- the character set stays utf8mb4, so existing values are kept byte-for-byte.
--
-- The schema declares @default("") on the four prompt/asset text columns, and
-- `prisma migrate diff` emits `DEFAULT ''` for them. MySQL rejects a literal
-- default on TEXT/MEDIUMTEXT (error 1101), so it is left out here, as in the
-- init migration. The columns keep having no database default, as today.
--
-- MySQL rebuilds each table for a type change (ALGORITHM=COPY): writes to that
-- table wait until its ALTER finishes.

-- AlterTable
ALTER TABLE `ActivityLog` MODIFY `changes` MEDIUMTEXT NULL;

-- AlterTable
ALTER TABLE `AssetTranslation` MODIFY `value` MEDIUMTEXT NOT NULL;

-- AlterTable
ALTER TABLE `PromptAssetVersion` MODIFY `value` MEDIUMTEXT NOT NULL;

-- AlterTable
ALTER TABLE `PromptExecutionLog` MODIFY `input` MEDIUMTEXT NOT NULL,
    MODIFY `output` MEDIUMTEXT NOT NULL,
    MODIFY `errorMessage` TEXT NULL;

-- AlterTable
ALTER TABLE `PromptTranslation` MODIFY `promptText` MEDIUMTEXT NOT NULL;

-- AlterTable
ALTER TABLE `PromptVersion` MODIFY `promptText` MEDIUMTEXT NOT NULL;

-- AlterTable
ALTER TABLE `SystemPrompt` MODIFY `description` VARCHAR(500) NULL,
    MODIFY `promptText` MEDIUMTEXT NOT NULL;
