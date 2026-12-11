/**
 * Maximum length of prompt and asset text (prompt versions, prompt and asset
 * translations, asset versions, system prompts), in characters as
 * class-validator's @MaxLength counts them: an emoji counts as one.
 *
 * These columns are MEDIUMTEXT: 16,777,215 bytes. A character takes at most
 * 4 bytes in utf8mb4, so a value at this limit stays under 4 MB.
 */
export const MAX_PROMPT_TEXT_LENGTH = 1_000_000;

/**
 * Size limit for JSON request bodies. Express's default (100 KB) is too small
 * for long prompts; this fits a prompt at MAX_PROMPT_TEXT_LENGTH. Keep it under
 * 16 MB: it also bounds any single text field, and the activity log stores the
 * whole body as JSON in a MEDIUMTEXT column.
 */
export const JSON_BODY_LIMIT = '10mb';
