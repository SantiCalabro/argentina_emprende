import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

export enum UserRole {
  SUPERADMIN = "superadmin",
  COMMUNITY_ADMIN = "community_admin",
  DELEGATE = "delegate",
  USER = "user",
}

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column({ type: "uuid" })
  community_id: string;

  @Column({ type: "uuid" })
  location_id: string;

  @Column({ type: "varchar" })
  first_name: string;

  @Column({ type: "varchar" })
  last_name: string;

  @Column({ type: "varchar", unique: true })
  email: string;

  @Column({ type: "varchar" })
  password_hash: string;

  @Column({ type: "varchar" })
  whatsapp: string;

  @Column({ type: "date", nullable: true })
  birth_date: string | null;

  @Column({ type: "varchar", nullable: true })
  avatar_url: string | null;

  @Column({ type: "varchar", nullable: true })
  cv_url: string | null;

  @Column({ type: "enum", enum: UserRole, default: UserRole.USER })
  role: string;

  @Column({ type: "boolean", default: false })
  is_suspended: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;
}
