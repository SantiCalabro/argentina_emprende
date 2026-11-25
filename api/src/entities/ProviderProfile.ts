import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  Relation,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { User } from "./User";
import { Category } from "./Category";

@Entity({ name: "provider_profiles" })
export class ProviderProfile {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", unique: true })
  user_id: string;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "boolean", default: false })
  is_available: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @OneToOne(() => User, (user) => user.provider_profile, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @ManyToMany(() => Category, (category) => category.provider_profiles)
  @JoinTable({
    name: "provider_profile_categories",
    joinColumn: { name: "provider_profile_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "category_id", referencedColumnName: "id" },
  })
  categories: Relation<Category[]>;
}
