import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Relation,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";
import { Service } from "./Service";

@Entity({ name: "favorite_services" })
export class FavoriteService {
  @PrimaryGeneratedColumn("uuid")
  user_id: string;

  @Column({ type: "uuid" })
  service_id: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.favorite_services)
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @ManyToOne(() => Service, (service) => service.favorite_service)
  @JoinColumn({ name: "service_id" })
  service: Relation<Service>;
}
