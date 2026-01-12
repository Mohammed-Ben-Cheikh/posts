import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    type: 'string',
    example: 'the exemple title',
  })
  title: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    type: 'string',
    example:
      'the exemple title the exemple title the exemple title the exemple title the exemple title the exemple title the exemple title',
  })
  contente: string;
}
