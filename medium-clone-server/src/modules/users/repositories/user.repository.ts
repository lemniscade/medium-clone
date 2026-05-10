import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../entities/user.entity";

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>
  ) {}

  async findByEmail(email: string) {
    return this.repository.findOne({
      where: { email },
    });
  }

  async findById(id: number) {
    return this.repository.findOne({
      where: { id },
    });
  }

  async createUser(user: Partial<User>) {
    const newUser = this.repository.create(user);
    return this.repository.save(newUser);
  }
}