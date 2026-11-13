import { Entity, Column, CreateDateColumn } from "typeorm";

@Entity({ name: "favorite_jobs" })
export class FavoriteJob {
  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "uuid" })
  job_id: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
