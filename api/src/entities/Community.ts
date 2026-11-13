import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  type Relation,
} from "typeorm";
import { Location } from "./Location";

@Entity({ name: "communities" })
export class Community {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column({ type: "varchar" })
  name: string;
  @Column({ type: "varchar", length: 120, unique: true })
  slug: string;
  @Column({ type: "boolean", default: true })
  is_active: boolean;
  @OneToMany(() => Location, (location) => location.community)
  locations: Relation<Location[]>;
}
