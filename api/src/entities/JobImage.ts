import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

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
}
