import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  Check,
} from "typeorm";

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
}
