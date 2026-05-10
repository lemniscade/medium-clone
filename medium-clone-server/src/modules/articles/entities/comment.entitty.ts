import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from "typeorm";
import { User } from "../../users/entities/user.entity";
import { Article } from "./articles.entity";

@Entity("comments")
export class Comment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column("text")
  body!: string;

  @CreateDateColumn()
  createdAt!: Date;

  // author
  @ManyToOne(() => User, (user) => user.comments, {
    onDelete: "CASCADE",
  })
  author!: User;

  // article
  @ManyToOne(() => Article, (article) => article.comments, {
    onDelete: "CASCADE",
  })
  article!: Article;
}