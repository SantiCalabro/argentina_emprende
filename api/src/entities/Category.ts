import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToMany,
  Relation,
} from "typeorm";
import { ProviderProfile } from "./ProviderProfile";

@Entity({ name: "categories" })
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar" })
  name: string;
  @Column({ type: "varchar" })
  slug: string;

  @ManyToMany(
    () => ProviderProfile,
    (provider_profile) => provider_profile.categories,
  )
  provider_profiles: Relation<ProviderProfile[]>;
}
