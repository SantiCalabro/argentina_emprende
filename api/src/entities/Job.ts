import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Relation,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from "typeorm";
import { Location } from "./Location";
import { User } from "./User";
import { JobImage } from "./JobImage";
import { Application } from "./Application";
import { FavoriteJob } from "./FavoriteJob";
import { Category } from "./Category";

export enum JobStatus {
  OPEN = "open",
  IN_PROGRESS = "in_progress",
  PAUSED = "paused",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

@Entity({ name: "jobs" })
export class Job {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "uuid" })
  community_id: string;

  @Column({ type: "uuid" })
  category_id: string;

  @Column({ type: "uuid" })
  location_id: string;

  @Column({ type: "varchar" })
  title: string;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "enum", enum: JobStatus, default: JobStatus.OPEN })
  status: string;

  @Column({ type: "date", nullable: true })
  deadline: string | null;

  @Column({ type: "boolean", default: false })
  is_hidden: boolean;

  @ManyToOne(() => Location, (location) => location.jobs)
  @JoinColumn({ name: "location_id" })
  location: Relation<Location>;

  @ManyToOne(() => Category, (category) => category.jobs)
  @JoinColumn({ name: "category_id" })
  category: Relation<Category>;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.jobs)
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @OneToMany(() => JobImage, (job_image) => job_image.job)
  job_image: Relation<JobImage[]>;

  @OneToMany(() => Application, (application) => application.job)
  application: Relation<Application[]>;

  @OneToMany(() => FavoriteJob, (favorite_job) => favorite_job.job)
  favorite_jobs: Relation<FavoriteJob[]>;
}
