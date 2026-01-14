import { IsString, IsEnum, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  password: string;

  @IsString()
  email: string;

  @IsEnum(['admin', 'user'], {
    message: 'valid role required',
  })
  role: 'admin' | 'user';
}
