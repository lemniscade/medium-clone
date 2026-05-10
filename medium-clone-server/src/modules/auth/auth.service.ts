import { Injectable, UnauthorizedException } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";
import { RegisterDto } from "./dto/register.dto";
import { UsersService } from "../users/users.service";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
  private readonly usersService: UsersService,
  private readonly jwtService: JwtService
) {}

  async register(dto: RegisterDto) {
  const hashedPassword = await bcrypt.hash(
    dto.password,
    10
  );

  return this.usersService.create({
    ...dto,
    password: hashedPassword,
  });
}

  async login(dto: LoginDto) {
  const user = await this.usersService.findByEmail(
    dto.email
  );

  if (!user) {
    throw new UnauthorizedException();
  }

  const valid = await bcrypt.compare(
    dto.password,
    user.password
  );

  if (!valid) {
    throw new UnauthorizedException();
  }

  return {
    token: this.jwtService.sign({
      sub: user.id,
    }),
  };
}
}