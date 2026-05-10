import { Injectable } from "@nestjs/common";
import { UserRepository } from "./repositories/user.repository";

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository
  ) {}

  findByEmail(email: string) {
    return this.userRepository.findByEmail(email);
  }

  create(user: any) {
    return this.userRepository.createUser(user);
  }
}