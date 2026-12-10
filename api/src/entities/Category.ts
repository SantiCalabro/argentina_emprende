import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToMany,
  Relation,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { ProviderProfile } from "./ProviderProfile";
import { Service } from "./Service";

@Entity({ name: "categories" })
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar" })
  name: string;
  @Column({ type: "varchar" })
  slug: string;

  @OneToMany(() => Service, (service) => service.category)
  service: Relation<Service>;

  @ManyToMany(
    () => ProviderProfile,
    (provider_profile) => provider_profile.categories,
  )
  provider_profiles: Relation<ProviderProfile[]>;
}
