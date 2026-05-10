import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { User } from "../../users/entities/user.entity";
import { Comment } from "./comment.entitty";

@Entity("articles")
export class Article {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ unique: true })
  slug!: string;

  @Column("text")
  body!: string;

  @Column({ default: 0 })
  favoritesCount!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // author relation
  @ManyToOne(() => User, (user) => user.articles, {
    onDelete: "CASCADE",
  })
  author!: User;

  // comments relation
  @OneToMany(() => Comment, (comment) => comment.article)
  comments!: Comment[];
}