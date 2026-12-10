import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
  Relation,
  OneToMany,
  OneToOne,
} from "typeorm";
import { User } from "./User";
import { ServicePortfolio } from "./ServicePortfolio";
import { FavoriteService } from "./FavoriteService";
import { Review } from "./Review";
import { Location } from "./Location";
import { Category } from "./Category";

@Entity({ name: "services" })
export class Service {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "uuid" })
  community_id: string;

  @Column({ type: "uuid" })
  category_id: string;

  @Column({ type: "varchar" })
  title: string;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "integer" })
  price_from: number;

  @Column({ type: "boolean" })
  is_active: boolean;

  @Column({ type: "boolean" })
  is_hidden: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.services, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @ManyToMany(() => Location, (location) => location.services)
  @JoinTable({
    name: "service_locations",
    joinColumn: { name: "service_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "location_id", referencedColumnName: "id" },
  })
  locations: Relation<Location[]>;

  @OneToMany(
    () => ServicePortfolio,
    (service_portfolio) => service_portfolio.service,
  )
  service_portfolio: Relation<ServicePortfolio[]>;

  @OneToMany(
    () => FavoriteService,
    (favorite_service) => favorite_service.service,
  )
  favorite_service: Relation<FavoriteService[]>;

  @OneToMany(() => Review, (review) => review.service)
  review: Relation<Review[]>;

  @ManyToOne(() => Category, (category) => category.service)
  @JoinColumn({ name: "category_id" })
  category: Relation<Category>;
}
