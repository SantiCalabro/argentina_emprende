import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  Check,
  ManyToOne,
  JoinColumn,
  Relation,
  OneToOne,
} from "typeorm";
import { User } from "./User";
import { Job } from "./Job";

@Entity({ name: "reviews" })
export class Review {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  job_id: string;

  @Column({ type: "uuid" })
  author_id: string;
  @Column({ type: "uuid" })
  reviewed_user_id: string;

  @Column({ type: "varchar" })
  title: string;

  @Column({ type: "text" })
  comment: string;

  @Column({ type: "smallint", unsigned: true })
  rating: number;
  @Check('"rating" BETWEEN 1 AND 5')
  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.reviews_written, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "author_id" })
  author: Relation<User>;

  @ManyToOne(() => User, (user) => user.reviews_received, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "reviewed_user_id" })
  reviewed_user: Relation<User>;

  @OneToOne(() => Job, (job) => job.review)
  @JoinColumn({ name: "job_id" })
  job: Relation<Job>;
}
