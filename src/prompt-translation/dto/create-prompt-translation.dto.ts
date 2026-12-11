import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsLocale,
  Length,
  MaxLength,
} from 'class-validator';
import { MAX_PROMPT_TEXT_LENGTH } from '../../common/constants/text-limits';

export class CreatePromptTranslationDto {
  @ApiProperty({
    description: 'Código de idioma para esta traducción (formato xx-XX)',
    example: 'es-ES',
  })
  @IsString()
  @IsNotEmpty()
  @IsLocale()
  @Length(5, 5)
  languageCode: string;

  @ApiProperty({ description: 'Texto del prompt traducido a este idioma' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(MAX_PROMPT_TEXT_LENGTH)
  promptText: string;
}
