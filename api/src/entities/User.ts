import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Relation,
  OneToOne,
  OneToMany,
} from "typeorm";
import { Location } from "./Location";
import { ProviderProfile } from "./ProviderProfile";
import { Service } from "./Service";
import { Portfolio } from "./Portfolio";
import { FavoriteService } from "./FavoriteService";
import { Review } from "./Review";
import { Job } from "./Job";
import { Application } from "./Application";
import { FavoriteJob } from "./FavoriteJob";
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
  @Column({ type: "uuid", nullable: true })
  community_id: string | null;

  @Column({ type: "uuid", nullable: true })
  location_id: string | null;

  @Column({ type: "varchar" })
  first_name: string;

  @Column({ type: "varchar" })
  last_name: string;

  @Column({ type: "varchar", unique: true })
  email: string;

  @Column({ type: "varchar", nullable: true })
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

  @ManyToOne(() => Location, (location) => location.users)
  @JoinColumn({ name: "location_id" })
  location: Relation<Location>;

  @OneToOne(() => ProviderProfile, (profile) => profile.user)
  provider_profile: Relation<ProviderProfile> | null;

  @OneToMany(() => Service, (service) => service.user)
  services: Relation<Service[]> | null;

  @OneToMany(() => Portfolio, (portfolio_item) => portfolio_item.user)
  portfolio_items: Relation<Portfolio[]> | null;

  @OneToMany(() => FavoriteService, (favorite_service) => favorite_service.user)
  favorite_services: Relation<FavoriteService[]> | null;

  @OneToMany(() => Review, (review) => review.author)
  reviews_written: Relation<Review[]> | null;

  @OneToMany(() => Review, (review) => review.reviewed_user)
  reviews_received: Relation<Review[]> | null;

  @OneToMany(() => Job, (job) => job.user)
  jobs: Relation<Job[]>;

  @OneToMany(() => Application, (application) => application.user)
  applications: Relation<Application[]>;

  @OneToMany(() => FavoriteJob, (favorite_jobs) => favorite_jobs.user)
  favorite_jobs: Relation<FavoriteJob[]>;
}
