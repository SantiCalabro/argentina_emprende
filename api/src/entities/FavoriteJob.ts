import {
  Entity,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Relation,
  PrimaryGeneratedColumn,
  Index,
} from "typeorm";
import { User } from "./User";
import { Job } from "./Job";

@Entity({ name: "favorite_jobs" })
@Index(["user_id", "job_id"], { unique: true })
export class FavoriteJob {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "uuid" })
  job_id: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
  @ManyToOne(() => User, (user) => user.favorite_jobs)
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @ManyToOne(() => Job, (job) => job.favorite_jobs)
  @JoinColumn({ name: "job_id" })
  job: Relation<Job>;
}
