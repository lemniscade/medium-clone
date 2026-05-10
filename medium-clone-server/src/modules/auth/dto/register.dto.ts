import { IsEmail, IsString, MinLength } from "class-validator";

export class RegisterDto {
  @IsString()
  username!: string;

  @IsEmail()
  @IsString()
  email!: string;

  @MinLength(6)
  @IsString()
  password!: string;
}