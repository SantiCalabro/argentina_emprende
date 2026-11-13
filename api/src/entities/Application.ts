import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
} from "typeorm";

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
}
