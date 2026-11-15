import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Relation,
} from "typeorm";
import { Job } from "./Job";

@Entity({ name: "job_images" })
export class JobImage {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column({ type: "uuid" })
  job_id: string;

  @Column({ type: "varchar" })
  url: string;
  @Column({ type: "integer" })
  position: number;
  @ManyToOne(() => Job, (job) => job.job_image)
  @JoinColumn({ name: "job_id" })
  job: Relation<Job>;
}
