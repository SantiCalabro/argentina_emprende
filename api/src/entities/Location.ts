import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  type Relation,
  OneToMany,
} from "typeorm";
import { Community } from "./Community";
import { Job } from "./Job";
import { User } from "./User";
import { Service } from "./Service";

@Entity({ name: "locations" })
export class Location {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 130 })
  name: string;

  @Column({ type: "varchar" })
  province: string;

  @Column({ type: "uuid" })
  community_id: string;

  @ManyToOne(() => Community, (community) => community.locations)
  @JoinColumn({ name: "community_id" })
  community: Relation<Community>;

  @OneToMany(() => Job, (job) => job.location)
  jobs: Relation<Job[]>;

  @ManyToMany(() => Service, (service) => service.locations)
  services: Relation<Service[]>;

  @OneToMany(() => User, (user) => user.location)
  users: Relation<User[]>;
}
