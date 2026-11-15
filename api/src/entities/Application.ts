import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Relation,
} from "typeorm";
import { User } from "./User";
import { Job } from "./Job";

export enum ApplicationStatus {
  PENDING = "pending",
  READ = "read",
  CHOSEN = "chosen",
  DISMISSED = "dismissed",
  WITHDRAWN = "withdrawn",
}

@Entity({ name: "applications" })
export class Application {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column({ type: "uuid" })
  job_id: string;

  @Column({ type: "uuid" })
  applicant_id: string;
  @Column({ type: "varchar", nullable: true })
  cover_letter: string | null;

  @Column({
    type: "enum",
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING,
  })
  application_status: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.applications)
  @JoinColumn({ name: "applicant_id" })
  user: Relation<User>;
  @ManyToOne(() => Job, (job) => job.application)
  @JoinColumn({ name: "job_id" })
  job: Relation<Job>;
}
