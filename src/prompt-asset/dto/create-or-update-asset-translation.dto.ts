import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsDefined, Length, MaxLength } from 'class-validator';
import { MAX_PROMPT_TEXT_LENGTH } from '../../common/constants/text-limits';

export class CreateOrUpdateAssetTranslationDto {
  @ApiProperty({
    description: 'Código de idioma de la traducción (e.g., es-ES, fr-FR).',
    example: 'fr-FR',
  })
  @IsString()
  @Length(2, 10) // BCP 47
  languageCode: string;

  @ApiProperty({
    description: 'Valor traducido del asset para esta versión y idioma.',
  })
  @IsString()
  @IsDefined()
  @MaxLength(MAX_PROMPT_TEXT_LENGTH)
  value: string;
}
